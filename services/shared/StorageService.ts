/**
 * StorageService - File storage management for Unibe noPay
 * Handles Firebase Storage operations for images and documents
 *
 * @module StorageService
 */

import {
  ref,
  uploadBytes,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
  getMetadata,
  updateMetadata,
  UploadTask,
  UploadMetadata,
} from "firebase/storage";
import { storage } from "@/lib/firebase";

/**
 * Upload progress callback
 */
export type UploadProgressCallback = (progress: number) => void;

/**
 * File upload options
 */
export interface UploadOptions {
  onProgress?: UploadProgressCallback;
  metadata?: UploadMetadata;
  maxSize?: number; // in bytes
  allowedTypes?: string[]; // MIME types
}

/**
 * File metadata
 */
export interface FileMetadata {
  name: string;
  fullPath: string;
  bucket: string;
  size: number;
  contentType?: string;
  timeCreated: string;
  updated: string;
  downloadURL?: string;
}

class StorageServiceClass {
  private static instance: StorageServiceClass;

  // Storage paths
  private readonly PATHS = {
    profiles: "users/profiles",
    lostFound: "lost-found",
    academic: "academic",
    administrative: "administrative",
    events: "events",
    announcements: "announcements",
    documents: "documents",
  };

  // Max file sizes (in bytes)
  private readonly MAX_SIZES = {
    image: 5 * 1024 * 1024, // 5MB
    document: 10 * 1024 * 1024, // 10MB
  };

  // Allowed MIME types
  private readonly ALLOWED_TYPES = {
    images: ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"],
    documents: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ],
  };

  private constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): StorageServiceClass {
    if (!StorageServiceClass.instance) {
      StorageServiceClass.instance = new StorageServiceClass();
    }
    return StorageServiceClass.instance;
  }

  /**
   * Upload a file
   */
  async uploadFile(
    file: File,
    path: string,
    options?: UploadOptions
  ): Promise<string> {
    // Validate file size
    const maxSize = options?.maxSize || this.MAX_SIZES.image;
    if (file.size > maxSize) {
      throw new Error(
        `El archivo es demasiado grande. Tamaño máximo: ${this.formatBytes(
          maxSize
        )}`
      );
    }

    // Validate file type
    if (options?.allowedTypes && !options.allowedTypes.includes(file.type)) {
      throw new Error(
        `Tipo de archivo no permitido. Tipos permitidos: ${options.allowedTypes.join(
          ", "
        )}`
      );
    }

    const storageRef = ref(storage, path);

    // Upload with progress tracking if callback provided
    if (options?.onProgress) {
      return this.uploadWithProgress(file, storageRef, options);
    }

    // Simple upload
    const snapshot = await uploadBytes(storageRef, file, options?.metadata);
    return getDownloadURL(snapshot.ref);
  }

  /**
   * Upload file with progress tracking
   */
  private async uploadWithProgress(
    file: File,
    storageRef: any,
    options: UploadOptions
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const uploadTask = uploadBytesResumable(
        storageRef,
        file,
        options.metadata
      );

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          options.onProgress?.(progress);
        },
        (error) => {
          reject(new Error(`Error al subir archivo: ${error.message}`));
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(downloadURL);
          } catch (error: any) {
            reject(new Error(`Error al obtener URL: ${error.message}`));
          }
        }
      );
    });
  }

  /**
   * Upload profile image
   */
  async uploadProfileImage(
    userId: string,
    file: File,
    onProgress?: UploadProgressCallback
  ): Promise<string> {
    const fileName = `${userId}_${Date.now()}.${this.getFileExtension(
      file.name
    )}`;
    const path = `${this.PATHS.profiles}/${fileName}`;

    return this.uploadFile(file, path, {
      onProgress,
      maxSize: this.MAX_SIZES.image,
      allowedTypes: this.ALLOWED_TYPES.images,
      metadata: {
        contentType: file.type,
        customMetadata: {
          userId,
          uploadedAt: new Date().toISOString(),
        },
      },
    });
  }

  /**
   * Upload lost & found item image
   */
  async uploadLostFoundImage(
    itemId: string,
    file: File,
    onProgress?: UploadProgressCallback
  ): Promise<string> {
    const fileName = `${itemId}_${Date.now()}.${this.getFileExtension(
      file.name
    )}`;
    const path = `${this.PATHS.lostFound}/${fileName}`;

    return this.uploadFile(file, path, {
      onProgress,
      maxSize: this.MAX_SIZES.image,
      allowedTypes: this.ALLOWED_TYPES.images,
      metadata: {
        contentType: file.type,
        customMetadata: {
          itemId,
          uploadedAt: new Date().toISOString(),
        },
      },
    });
  }

  /**
   * Upload administrative document/image
   */
  async uploadAdministrativeFile(
    file: File,
    category: string,
    onProgress?: UploadProgressCallback
  ): Promise<string> {
    const fileName = `${category}_${Date.now()}.${this.getFileExtension(
      file.name
    )}`;
    const path = `${this.PATHS.administrative}/${fileName}`;

    const isImage = this.ALLOWED_TYPES.images.includes(file.type);
    const allowedTypes = isImage
      ? this.ALLOWED_TYPES.images
      : [...this.ALLOWED_TYPES.images, ...this.ALLOWED_TYPES.documents];

    return this.uploadFile(file, path, {
      onProgress,
      maxSize: isImage ? this.MAX_SIZES.image : this.MAX_SIZES.document,
      allowedTypes,
      metadata: {
        contentType: file.type,
        customMetadata: {
          category,
          uploadedAt: new Date().toISOString(),
        },
      },
    });
  }

  /**
   * Upload event image
   */
  async uploadEventImage(
    eventId: string,
    file: File,
    onProgress?: UploadProgressCallback
  ): Promise<string> {
    const fileName = `${eventId}_${Date.now()}.${this.getFileExtension(
      file.name
    )}`;
    const path = `${this.PATHS.events}/${fileName}`;

    return this.uploadFile(file, path, {
      onProgress,
      maxSize: this.MAX_SIZES.image,
      allowedTypes: this.ALLOWED_TYPES.images,
      metadata: {
        contentType: file.type,
        customMetadata: {
          eventId,
          uploadedAt: new Date().toISOString(),
        },
      },
    });
  }

  /**
   * Upload announcement image
   */
  async uploadAnnouncementImage(
    announcementId: string,
    file: File,
    onProgress?: UploadProgressCallback
  ): Promise<string> {
    const fileName = `${announcementId}_${Date.now()}.${this.getFileExtension(
      file.name
    )}`;
    const path = `${this.PATHS.announcements}/${fileName}`;

    return this.uploadFile(file, path, {
      onProgress,
      maxSize: this.MAX_SIZES.image,
      allowedTypes: this.ALLOWED_TYPES.images,
      metadata: {
        contentType: file.type,
        customMetadata: {
          announcementId,
          uploadedAt: new Date().toISOString(),
        },
      },
    });
  }

  /**
   * Delete a file
   */
  async deleteFile(filePath: string): Promise<void> {
    try {
      const fileRef = ref(storage, filePath);
      await deleteObject(fileRef);
    } catch (error: any) {
      throw new Error(`Error al eliminar archivo: ${error.message}`);
    }
  }

  /**
   * Delete file by URL
   */
  async deleteFileByURL(downloadURL: string): Promise<void> {
    try {
      // Extract path from URL
      const url = new URL(downloadURL);
      const pathMatch = url.pathname.match(/\/o\/(.+?)\?/);

      if (!pathMatch) {
        throw new Error("No se pudo extraer la ruta del archivo");
      }

      const filePath = decodeURIComponent(pathMatch[1]);
      await this.deleteFile(filePath);
    } catch (error: any) {
      throw new Error(`Error al eliminar archivo por URL: ${error.message}`);
    }
  }

  /**
   * Get file metadata
   */
  async getFileMetadata(filePath: string): Promise<FileMetadata> {
    try {
      const fileRef = ref(storage, filePath);
      const metadata = await getMetadata(fileRef);
      const downloadURL = await getDownloadURL(fileRef);

      return {
        name: metadata.name,
        fullPath: metadata.fullPath,
        bucket: metadata.bucket,
        size: metadata.size,
        contentType: metadata.contentType,
        timeCreated: metadata.timeCreated,
        updated: metadata.updated,
        downloadURL,
      };
    } catch (error: any) {
      throw new Error(`Error al obtener metadatos: ${error.message}`);
    }
  }

  /**
   * List files in a directory
   */
  async listFiles(directoryPath: string): Promise<FileMetadata[]> {
    try {
      const dirRef = ref(storage, directoryPath);
      const result = await listAll(dirRef);

      const fileMetadataPromises = result.items.map(async (itemRef) => {
        const metadata = await getMetadata(itemRef);
        const downloadURL = await getDownloadURL(itemRef);

        return {
          name: metadata.name,
          fullPath: metadata.fullPath,
          bucket: metadata.bucket,
          size: metadata.size,
          contentType: metadata.contentType,
          timeCreated: metadata.timeCreated,
          updated: metadata.updated,
          downloadURL,
        };
      });

      return Promise.all(fileMetadataPromises);
    } catch (error: any) {
      throw new Error(`Error al listar archivos: ${error.message}`);
    }
  }

  /**
   * Get download URL for a file
   */
  async getDownloadURL(filePath: string): Promise<string> {
    try {
      const fileRef = ref(storage, filePath);
      return getDownloadURL(fileRef);
    } catch (error: any) {
      throw new Error(`Error al obtener URL de descarga: ${error.message}`);
    }
  }

  /**
   * Compress image before upload (client-side)
   */
  async compressImage(
    file: File,
    maxWidth: number = 1920,
    maxHeight: number = 1080,
    quality: number = 0.8
  ): Promise<File> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          // Calculate new dimensions
          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);

          canvas.toBlob(
            (blob) => {
              if (blob) {
                const compressedFile = new File([blob], file.name, {
                  type: file.type,
                  lastModified: Date.now(),
                });
                resolve(compressedFile);
              } else {
                reject(new Error("Error al comprimir imagen"));
              }
            },
            file.type,
            quality
          );
        };

        img.onerror = () => reject(new Error("Error al cargar imagen"));
      };

      reader.onerror = () => reject(new Error("Error al leer archivo"));
    });
  }

  /**
   * Get file extension from filename
   */
  private getFileExtension(filename: string): string {
    return filename.split(".").pop()?.toLowerCase() || "";
  }

  /**
   * Format bytes to human-readable format
   */
  private formatBytes(bytes: number, decimals: number = 2): string {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  }

  /**
   * Validate file
   */
  validateFile(
    file: File,
    maxSize: number,
    allowedTypes: string[]
  ): { valid: boolean; error?: string } {
    if (file.size > maxSize) {
      return {
        valid: false,
        error: `El archivo es demasiado grande. Tamaño máximo: ${this.formatBytes(
          maxSize
        )}`,
      };
    }

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: `Tipo de archivo no permitido. Tipos permitidos: ${allowedTypes.join(
          ", "
        )}`,
      };
    }

    return { valid: true };
  }
}

export const StorageService = StorageServiceClass.getInstance();
