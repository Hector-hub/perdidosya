# Unibe noPay - API Reference

## Servicios Compartidos (Shared Services)

### AuthService

Servicio centralizado de autenticación y gestión de usuarios.

#### `signInWithEmail(email: string, password: string): Promise<UnibeuserProfile>`

Inicia sesión con email y contraseña.

**Parámetros:**

- `email` (string): Correo institucional
- `password` (string): Contraseña

**Retorna:** `Promise<UnibeuserProfile>` - Perfil del usuario

**Errores:**

- "Tu cuenta ha sido desactivada" - Cuenta inactiva
- "Correo electrónico inválido"
- "Contraseña incorrecta"

**Ejemplo:**

```typescript
try {
  const profile = await AuthService.signInWithEmail(
    "estudiante@unibe.edu.do",
    "password123"
  );
  console.log(profile.displayName);
} catch (error) {
  console.error(error.message);
}
```

---

#### `signInWithGoogle(): Promise<UnibeuserProfile>`

Inicia sesión con cuenta de Google (institucional).

**Retorna:** `Promise<UnibeuserProfile>`

**Errores:**

- "Debes usar tu correo institucional (@unibe.edu.do)"

---

#### `createUser(email, password, displayName, role): Promise<UnibeuserProfile>`

Crea un nuevo usuario.

**Parámetros:**

- `email` (string): Correo institucional
- `password` (string): Contraseña (mínimo 6 caracteres)
- `displayName` (string): Nombre completo
- `role` (UserRole): Rol del usuario (default: "student")

---

#### `getUserProfile(userId: string): Promise<UnibeuserProfile>`

Obtiene el perfil de un usuario.

---

#### `updateUserProfile(userId: string, updates: Partial<UnibeuserProfile>): Promise<void>`

Actualiza el perfil de un usuario.

---

#### `signOut(): Promise<void>`

Cierra la sesión actual.

---

### FirestoreService

Servicio genérico para operaciones de Firestore.

#### `create<T>(collectionName: string, data: Omit<T, 'id'>): Promise<string>`

Crea un documento con ID auto-generado.

**Ejemplo:**

```typescript
const itemId = await FirestoreService.create("items", {
  name: "Laptop",
  description: "MacBook Pro 2020",
  location: "Biblioteca",
});
```

---

#### `getById<T>(collectionName: string, documentId: string): Promise<T | null>`

Obtiene un documento por ID.

---

#### `getAll<T>(collectionName: string, options?: QueryOptions): Promise<T[]>`

Obtiene todos los documentos con opciones de filtrado.

**QueryOptions:**

```typescript
interface QueryOptions {
  orderByField?: string;
  orderDirection?: "asc" | "desc";
  limitCount?: number;
  whereConditions?: Array<{
    field: string;
    operator: "==" | "!=" | "<" | "<=" | ">" | ">=" | "in" | "array-contains";
    value: any;
  }>;
}
```

**Ejemplo:**

```typescript
const activeItems = await FirestoreService.getAll("items", {
  whereConditions: [{ field: "status", operator: "==", value: "active" }],
  orderByField: "createdAt",
  orderDirection: "desc",
  limitCount: 10,
});
```

---

#### `update<T>(collectionName: string, documentId: string, data: Partial<T>): Promise<void>`

Actualiza un documento.

---

#### `delete(collectionName: string, documentId: string): Promise<void>`

Elimina un documento.

---

### NotificationService

Servicio de notificaciones push y gestión de avisos.

#### `sendToUsers(userIds, title, body, type, options?): Promise<string>`

Envía notificación a usuarios específicos.

**Parámetros:**

- `userIds` (string[]): IDs de usuarios
- `title` (string): Título de la notificación
- `body` (string): Contenido
- `type` (NotificationType): Tipo de notificación
- `options` (object): Opciones adicionales

**Ejemplo:**

```typescript
await NotificationService.sendToUsers(
  ["user1", "user2"],
  "Nueva calificación",
  "Tu calificación de Programación I está disponible",
  "academic",
  {
    priority: "high",
    actionUrl: "/modules/academics",
  }
);
```

---

#### `sendToRoles(roles, title, body, type, options?): Promise<string>`

Envía notificación a roles específicos.

**Ejemplo:**

```typescript
await NotificationService.sendToRoles(
  ["student"],
  "Aviso Importante",
  "Inscripciones abiertas del 15-30 de diciembre",
  "communication",
  { priority: "urgent" }
);
```

---

#### `getUserNotifications(userId, userRole, unreadOnly?): Promise<Notification[]>`

Obtiene notificaciones de un usuario.

---

#### `markAsRead(notificationId: string): Promise<void>`

Marca una notificación como leída.

---

### StorageService

Servicio de gestión de archivos en Firebase Storage.

#### `uploadFile(file, path, options?): Promise<string>`

Sube un archivo a Storage.

**Opciones:**

```typescript
interface UploadOptions {
  onProgress?: (progress: number) => void;
  metadata?: UploadMetadata;
  maxSize?: number; // bytes
  allowedTypes?: string[]; // MIME types
}
```

**Ejemplo:**

```typescript
const url = await StorageService.uploadFile(file, "lost-found/item123.jpg", {
  onProgress: (progress) => console.log(`${progress}%`),
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ["image/jpeg", "image/png"],
});
```

---

#### `uploadProfileImage(userId, file, onProgress?): Promise<string>`

Sube imagen de perfil.

---

#### `uploadLostFoundImage(itemId, file, onProgress?): Promise<string>`

Sube imagen para objeto perdido/encontrado.

---

#### `deleteFile(filePath: string): Promise<void>`

Elimina un archivo.

---

#### `deleteFileByURL(downloadURL: string): Promise<void>`

Elimina un archivo por su URL de descarga.

---

#### `compressImage(file, maxWidth, maxHeight, quality): Promise<File>`

Comprime una imagen antes de subirla.

**Ejemplo:**

```typescript
const compressedFile = await StorageService.compressImage(
  file,
  1920, // maxWidth
  1080, // maxHeight
  0.8 // quality (0-1)
);
```

---

## AcademicService (Module Specific)

Servicio del módulo académico (Mock implementation).

#### `getSchedule(userId: string, semester: string): Promise<Schedule>`

Obtiene el horario de un estudiante.

**Ejemplo:**

```typescript
const schedule = await AcademicService.getSchedule("user123", "2025-1");
console.log(schedule.courses);
```

---

#### `getGrades(userId: string, semester?: string): Promise<Grade[]>`

Obtiene calificaciones de un estudiante.

---

#### `getAcademicHistory(userId: string): Promise<AcademicHistory>`

Obtiene historial académico completo.

---

#### `getPensum(careerId: string): Promise<Pensum>`

Obtiene el pensum de una carrera.

---

#### `calculateGPA(grades: Grade[]): number`

Calcula el GPA basado en calificaciones.

---

## Tipos (Types)

### UnibeuserProfile

```typescript
interface UnibeuserProfile {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole; // "student" | "teacher" | "admin" | "staff"
  studentId?: string;
  employeeId?: string;
  department?: string;
  career?: string;
  semester?: number;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Notification

```typescript
interface Notification {
  id?: string;
  title: string;
  body: string;
  type: NotificationType;
  priority: NotificationPriority;
  targetRoles?: UserRole[];
  targetUsers?: string[];
  imageUrl?: string;
  actionUrl?: string;
  data?: Record<string, any>;
  read: boolean;
  sentAt: Timestamp;
  expiresAt?: Timestamp;
  createdBy: string;
  createdAt: Timestamp;
}
```

### Schedule

```typescript
interface Schedule {
  id: string;
  userId: string;
  semester: string;
  courses: ScheduledCourse[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

interface ScheduledCourse {
  courseId: string;
  courseCode: string;
  courseName: string;
  section: string;
  professor: string;
  credits: number;
  schedule: ClassTime[];
  classroom?: string;
  color?: string;
}
```

---

## Hooks Personalizados

### useUnibeAuth

Hook para gestión de autenticación.

**Uso:**

```typescript
import { useUnibeAuth } from "@/hooks/useUnibeAuth";

function MyComponent() {
  const { user, profile, loading, isAuthenticated } = useUnibeAuth();

  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <div>Please login</div>;

  return <div>Welcome {profile?.displayName}</div>;
}
```

**Retorna:**

```typescript
{
  user: User | null;
  profile: UnibeuserProfile | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
}
```

---

## Constantes

### User Roles

```typescript
type UserRole = "student" | "teacher" | "admin" | "staff";
```

### Notification Types

```typescript
type NotificationType =
  | "academic"
  | "administrative"
  | "communication"
  | "event"
  | "lost-found"
  | "system";
```

### Notification Priorities

```typescript
type NotificationPriority = "low" | "medium" | "high" | "urgent";
```

---

## Códigos de Error Comunes

| Código                | Descripción           | Solución                   |
| --------------------- | --------------------- | -------------------------- |
| `auth/invalid-email`  | Email inválido        | Verificar formato de email |
| `auth/user-not-found` | Usuario no existe     | Verificar credenciales     |
| `auth/wrong-password` | Contraseña incorrecta | Verificar contraseña       |
| `permission-denied`   | Sin permisos          | Verificar role del usuario |
| `not-found`           | Documento no existe   | Verificar ID del documento |

---

## Rate Limits

- **Firebase Auth:** 100 requests/segundo por IP
- **Firestore Reads:** 50,000/día (free tier)
- **Firestore Writes:** 20,000/día (free tier)
- **Storage Downloads:** 1 GB/día (free tier)

---

## Buenas Prácticas

1. **Siempre verificar autenticación:**

```typescript
const { isAuthenticated } = useUnibeAuth();
if (!isAuthenticated) router.push("/auth/login");
```

2. **Manejar errores:**

```typescript
try {
  await service.someMethod();
} catch (error) {
  console.error(error);
  toast.error(error.message);
}
```

3. **Validar roles:**

```typescript
if (!AuthService.hasRole(profile, ["admin", "teacher"])) {
  return <div>Access denied</div>;
}
```

4. **Comprimir imágenes antes de subir:**

```typescript
const compressed = await StorageService.compressImage(file);
const url = await StorageService.uploadFile(compressed, path);
```

---

## Changelog

### v1.0.0 (2025-10-31)

- Implementación inicial de servicios compartidos
- Módulo Académico con mock data
- Sistema de autenticación con roles
- Dashboard unificado

---

## Soporte

Para dudas sobre la API:

- Email técnico: dev@unibe.edu.do
- Documentación: `/docs/technical/README.md`
