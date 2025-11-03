/**
 * FirestoreService - Centralized Firestore operations for Unibe noPay
 * Provides common CRUD operations and query utilities
 *
 * @module FirestoreService
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  QueryConstraint,
  DocumentData,
  Timestamp,
  WriteBatch,
  writeBatch,
  increment,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

/**
 * Generic document interface
 */
export interface FirestoreDocument {
  id?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  [key: string]: any;
}

/**
 * Pagination options
 */
export interface PaginationOptions {
  pageSize?: number;
  lastDoc?: any;
}

/**
 * Query options
 */
export interface QueryOptions {
  orderByField?: string;
  orderDirection?: "asc" | "desc";
  limitCount?: number;
  whereConditions?: Array<{
    field: string;
    operator: "==" | "!=" | "<" | "<=" | ">" | ">=" | "in" | "array-contains";
    value: any;
  }>;
}

class FirestoreServiceClass {
  private static instance: FirestoreServiceClass;

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): FirestoreServiceClass {
    if (!FirestoreServiceClass.instance) {
      FirestoreServiceClass.instance = new FirestoreServiceClass();
    }
    return FirestoreServiceClass.instance;
  }

  /**
   * Create a new document with auto-generated ID
   */
  async create<T extends FirestoreDocument>(
    collectionName: string,
    data: Omit<T, "id">
  ): Promise<string> {
    const docData = {
      ...data,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, collectionName), docData);
    return docRef.id;
  }

  /**
   * Create a document with custom ID
   */
  async createWithId<T extends FirestoreDocument>(
    collectionName: string,
    documentId: string,
    data: Omit<T, "id">
  ): Promise<void> {
    const docData = {
      ...data,
      id: documentId,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    const docRef = doc(db, collectionName, documentId);
    await setDoc(docRef, docData);
  }

  /**
   * Get a single document by ID
   */
  async getById<T extends FirestoreDocument>(
    collectionName: string,
    documentId: string
  ): Promise<T | null> {
    const docRef = doc(db, collectionName, documentId);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return null;
    }

    return {
      id: docSnap.id,
      ...docSnap.data(),
    } as T;
  }

  /**
   * Get all documents from a collection
   */
  async getAll<T extends FirestoreDocument>(
    collectionName: string,
    options?: QueryOptions
  ): Promise<T[]> {
    const constraints: QueryConstraint[] = [];

    if (options?.whereConditions) {
      options.whereConditions.forEach((condition) => {
        constraints.push(
          where(condition.field, condition.operator as any, condition.value)
        );
      });
    }

    if (options?.orderByField) {
      constraints.push(
        orderBy(options.orderByField, options.orderDirection || "asc")
      );
    }

    if (options?.limitCount) {
      constraints.push(limit(options.limitCount));
    }

    const q = query(collection(db, collectionName), ...constraints);
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as T)
    );
  }

  /**
   * Update a document
   */
  async update<T extends FirestoreDocument>(
    collectionName: string,
    documentId: string,
    data: Partial<T>
  ): Promise<void> {
    const docRef = doc(db, collectionName, documentId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  }

  /**
   * Delete a document
   */
  async delete(collectionName: string, documentId: string): Promise<void> {
    const docRef = doc(db, collectionName, documentId);
    await deleteDoc(docRef);
  }

  /**
   * Query documents with filters
   */
  async query<T extends FirestoreDocument>(
    collectionName: string,
    options: QueryOptions
  ): Promise<T[]> {
    return this.getAll<T>(collectionName, options);
  }

  /**
   * Get documents by field value
   */
  async getByField<T extends FirestoreDocument>(
    collectionName: string,
    field: string,
    value: any
  ): Promise<T[]> {
    return this.getAll<T>(collectionName, {
      whereConditions: [{ field, operator: "==", value }],
    });
  }

  /**
   * Check if document exists
   */
  async exists(collectionName: string, documentId: string): Promise<boolean> {
    const docRef = doc(db, collectionName, documentId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  }

  /**
   * Batch write operations
   */
  async batchWrite(
    operations: Array<{
      type: "create" | "update" | "delete";
      collectionName: string;
      documentId?: string;
      data?: any;
    }>
  ): Promise<void> {
    const batch = writeBatch(db);

    operations.forEach((operation) => {
      if (operation.type === "create" && operation.documentId) {
        const docRef = doc(db, operation.collectionName, operation.documentId);
        batch.set(docRef, {
          ...operation.data,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });
      } else if (operation.type === "update" && operation.documentId) {
        const docRef = doc(db, operation.collectionName, operation.documentId);
        batch.update(docRef, {
          ...operation.data,
          updatedAt: Timestamp.now(),
        });
      } else if (operation.type === "delete" && operation.documentId) {
        const docRef = doc(db, operation.collectionName, operation.documentId);
        batch.delete(docRef);
      }
    });

    await batch.commit();
  }

  /**
   * Increment a numeric field
   */
  async incrementField(
    collectionName: string,
    documentId: string,
    field: string,
    incrementValue: number = 1
  ): Promise<void> {
    const docRef = doc(db, collectionName, documentId);
    await updateDoc(docRef, {
      [field]: increment(incrementValue),
      updatedAt: Timestamp.now(),
    });
  }

  /**
   * Get documents with pagination
   */
  async getPaginated<T extends FirestoreDocument>(
    collectionName: string,
    options: QueryOptions & PaginationOptions
  ): Promise<{ documents: T[]; lastVisible: any }> {
    const constraints: QueryConstraint[] = [];

    if (options.whereConditions) {
      options.whereConditions.forEach((condition) => {
        constraints.push(
          where(condition.field, condition.operator as any, condition.value)
        );
      });
    }

    if (options.orderByField) {
      constraints.push(
        orderBy(options.orderByField, options.orderDirection || "asc")
      );
    }

    if (options.lastDoc) {
      constraints.push(startAfter(options.lastDoc));
    }

    if (options.pageSize) {
      constraints.push(limit(options.pageSize));
    }

    const q = query(collection(db, collectionName), ...constraints);
    const querySnapshot = await getDocs(q);

    const documents = querySnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as T)
    );

    const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];

    return { documents, lastVisible };
  }

  /**
   * Count documents in a collection (approximation)
   */
  async count(collectionName: string, options?: QueryOptions): Promise<number> {
    const docs = await this.getAll(collectionName, options);
    return docs.length;
  }

  /**
   * Subscribe to document changes
   */
  subscribeToDocument<T extends FirestoreDocument>(
    collectionName: string,
    documentId: string,
    callback: (data: T | null) => void
  ): () => void {
    const docRef = doc(db, collectionName, documentId);

    // This would use onSnapshot in a real implementation
    // For now, we'll return a simple unsubscribe function
    const unsubscribe = () => {
      // Cleanup logic here
    };

    return unsubscribe;
  }
}

export const FirestoreService = FirestoreServiceClass.getInstance();
