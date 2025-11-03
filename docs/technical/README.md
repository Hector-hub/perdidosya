# Unibe noPay - Documentación Técnica

## 📋 Índice

1. [Arquitectura del Sistema](#arquitectura-del-sistema)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Servicios Compartidos](#servicios-compartidos)
4. [Módulos](#módulos)
5. [Seguridad](#seguridad)
6. [Despliegue](#despliegue)

---

## 🏗️ Arquitectura del Sistema

### Stack Tecnológico

**Frontend:**

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **UI Components:** shadcn/ui, Radix UI
- **Animaciones:** Framer Motion
- **Gestión de Estado:** React Context API

**Backend / Cloud:**

- **Autenticación:** Firebase Authentication
- **Base de Datos:** Firestore
- **Almacenamiento:** Firebase Storage
- **Funciones:** Firebase Cloud Functions (futuro)
- **Notificaciones:** Firebase Cloud Messaging (FCM)

**Compatibilidad:**

- Progressive Web App (PWA)
- Capacitor para iOS/Android (futuro)

### Arquitectura Modular

El proyecto está organizado en módulos independientes:

```
/modules
  /academics       # Módulo Académico
  /administration  # Módulo Administrativo
  /communication   # Módulo de Comunicación
  /life/perdidosya # Módulo Vida Estudiantil (PerdidosYa!)
```

Cada módulo contiene:

- `/components` - Componentes específicos del módulo
- `/services` - Lógica de negocio y API calls
- `/types` - Definiciones de TypeScript

### Servicios Compartidos

Servicios reutilizables en `/services/shared`:

1. **AuthService** - Autenticación centralizada con roles
2. **FirestoreService** - Operaciones CRUD genéricas
3. **NotificationService** - Gestión de notificaciones push
4. **StorageService** - Gestión de archivos e imágenes

---

## 📁 Estructura del Proyecto

```
/unibe-nopay
├── app/                          # Next.js App Router
│   ├── dashboard/                # Dashboard principal
│   ├── landing/                  # Landing page pública
│   ├── auth/                     # Páginas de autenticación
│   ├── modules/                  # Páginas de módulos
│   │   ├── academics/
│   │   ├── administration/
│   │   ├── communication/
│   │   └── life/perdidosya/
│   └── layout.tsx                # Layout principal
├── modules/                      # Módulos de negocio
│   ├── academics/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   ├── administration/
│   ├── communication/
│   └── life/perdidosya/
├── components/                   # Componentes globales
│   ├── ui/                       # Componentes UI base
│   ├── unibe-navbar.tsx          # Navbar unificado
│   └── footer.tsx
├── services/                     # Servicios de negocio
│   └── shared/                   # Servicios compartidos
│       ├── AuthService.ts
│       ├── FirestoreService.ts
│       ├── NotificationService.ts
│       └── StorageService.ts
├── hooks/                        # Custom React Hooks
│   ├── useUnibeAuth.ts           # Hook de autenticación
│   └── useAuth.ts                # Hook legacy (PerdidosYa)
├── lib/                          # Librerías y utilidades
│   ├── firebase.ts               # Configuración Firebase
│   └── utils.ts
├── types/                        # Tipos TypeScript globales
├── public/                       # Archivos estáticos
└── docs/                         # Documentación
    ├── technical/                # Docs técnicas
    ├── api/                      # Referencia de APIs
    └── user-guides/              # Guías de usuario
```

---

## 🔐 Servicios Compartidos

### AuthService

**Responsabilidades:**

- Autenticación institucional (email/password, Google)
- Gestión de roles (student, teacher, admin, staff)
- Perfiles de usuario extendidos
- Verificación de email

**Uso:**

```typescript
import { AuthService } from "@/services/shared";

// Sign in
const profile = await AuthService.signInWithEmail(email, password);

// Check role
const isAdmin = AuthService.isAdmin(profile);

// Update profile
await AuthService.updateUserProfile(userId, { department: "Engineering" });
```

### FirestoreService

**Responsabilidades:**

- Operaciones CRUD genéricas
- Queries con filtros
- Paginación
- Batch operations

**Uso:**

```typescript
import { FirestoreService } from "@/services/shared";

// Create document
const id = await FirestoreService.create("collection", data);

// Get by ID
const doc = await FirestoreService.getById("collection", id);

// Query with filters
const docs = await FirestoreService.getAll("collection", {
  whereConditions: [{ field: "status", operator: "==", value: "active" }],
  orderByField: "createdAt",
  orderDirection: "desc",
});
```

### NotificationService

**Responsabilidades:**

- Envío de notificaciones push
- Notificaciones segmentadas por rol
- Gestión de suscripciones
- Preferencias de usuario

**Uso:**

```typescript
import { NotificationService } from "@/services/shared";

// Send to roles
await NotificationService.sendToRoles(
  ["student"],
  "Título",
  "Mensaje",
  "academic"
);

// Get user notifications
const notifications = await NotificationService.getUserNotifications(
  userId,
  userRole
);
```

### StorageService

**Responsabilidades:**

- Carga de archivos a Firebase Storage
- Compresión de imágenes
- Gestión de permisos
- URLs de descarga

**Uso:**

```typescript
import { StorageService } from "@/services/shared";

// Upload image
const url = await StorageService.uploadProfileImage(userId, file, (progress) =>
  console.log(progress)
);

// Delete file
await StorageService.deleteFileByURL(url);
```

---

## 📦 Módulos

### 1. Módulo Académico

**Funcionalidades:**

- Consulta de horarios
- Visualización de calificaciones
- Historial académico
- Pensum interactivo

**Servicios:**

- `AcademicService` - Mock APIs para datos académicos

**Rutas:**

- `/modules/academics` - Vista principal

### 2. Módulo Administrativo

**Funcionalidades:** (En desarrollo)

- Reportes de mantenimiento
- Gestión de inventario
- Solicitudes administrativas

**Acceso:**

- Roles: admin, staff

### 3. Módulo de Comunicación

**Funcionalidades:** (En desarrollo)

- Avisos institucionales
- Calendario de eventos
- Notificaciones push
- Segmentación por rol

**Acceso:**

- Todos los roles

### 4. Módulo Vida Estudiantil - PerdidosYa!

**Funcionalidades:**

- Reportar objetos perdidos/encontrados
- Catálogo de items
- Comentarios y likes
- Ubicaciones del campus

**Rutas:**

- `/modules/life/perdidosya` → Redirige a `/catalogo`

---

## 🔒 Seguridad

### Autenticación

- **Firebase Authentication** con email/password y Google OAuth
- Correos institucionales (@unibe.edu.do) requeridos (configurable)
- Verificación de email obligatoria

### Autorización

Sistema de roles:

- **student** - Acceso a académico, comunicación, vida estudiantil
- **teacher** - Acceso a académico, comunicación
- **admin** - Acceso completo
- **staff** - Acceso administrativo

### Protección de Datos

- Cumplimiento con **Ley 172-13** (Protección de Datos Personales - RD)
- HTTPS en todas las comunicaciones
- Cifrado en tránsito y reposo (Firebase)
- Reglas de seguridad en Firestore y Storage

### Firestore Security Rules (Ejemplo)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own profile
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId ||
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Academic data - students can only see their own
    match /academic/{studentId} {
      allow read: if request.auth.uid == studentId ||
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'teacher'];
    }
  }
}
```

---

## 🚀 Despliegue

### Entornos

1. **Desarrollo** - Local development
2. **Staging** - Firebase Hosting preview
3. **Producción** - Firebase Hosting

### Variables de Entorno

Crear `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### Comandos de Despliegue

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Deploy to Firebase
firebase deploy
```

### CI/CD

Pipeline configurado con GitHub Actions:

1. Build y test en cada push
2. Deploy automático a staging en PR
3. Deploy a producción en merge a main

---

## 📱 PWA Configuration

El proyecto está configurado como PWA:

- **manifest.json** - Configuración de la app
- **Service Worker** - Caching y offline support
- **next-pwa** - Plugin de Next.js para PWA

---

## 🧪 Testing

### Unit Tests

```bash
npm run test
```

### E2E Tests

```bash
npm run test:e2e
```

---

## 📞 Soporte

Para soporte técnico o reportar bugs:

- Email: soporte@unibe.edu.do
- GitHub Issues: [proyecto/issues](https://github.com/proyecto/issues)

---

## 📄 Licencia

Copyright © 2025 Universidad Iberoamericana (UNIBE)
Todos los derechos reservados.
