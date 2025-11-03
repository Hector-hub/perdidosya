# Unibe noPay 🎓

**La aplicación oficial de la Universidad Iberoamericana (UNIBE)** que centraliza servicios académicos, administrativos, de comunicación y vida estudiantil en una sola plataforma integral.

[![License](https://img.shields.io/badge/license-Proprietary-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-11.5-orange)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

---

## 🌟 Características Principales

### 📚 Módulo Académico
- Consulta de horarios por semestre
- Visualización de calificaciones parciales y finales
- Historial académico completo
- Pensum interactivo con seguimiento de progreso

### 🔧 Módulo Administrativo
- Reportes de mantenimiento con fotos y estado
- Inventario institucional y seguimiento
- Formularios de solicitudes administrativas
- Panel de control para personal administrativo

### 📢 Módulo de Comunicación
- Canal de avisos universitarios
- Notificaciones push segmentadas por rol
- Panel de eventos institucionales
- Sistema de alertas personalizadas

### 💖 Módulo Vida Estudiantil
- **PerdidosYa!** - Sistema de objetos perdidos y encontrados
- Servicios de apoyo estudiantil
- Comunidad universitaria conectada

---

## 🏗️ Arquitectura Técnica

### Frontend
- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **UI Components:** shadcn/ui, Radix UI
- **Animaciones:** Framer Motion
- **Gestión de Estado:** React Context API

### Backend/Cloud
- **Autenticación:** Firebase Authentication (Email/Password, Google OAuth)
- **Base de Datos:** Cloud Firestore
- **Almacenamiento:** Firebase Storage
- **Notificaciones:** Firebase Cloud Messaging (FCM)
- **Funciones:** Cloud Functions (futuro)

### Seguridad
- ✅ Cumplimiento de **Ley 172-13** (Protección de Datos Personales - RD)
- ✅ HTTPS en todas las comunicaciones
- ✅ Autenticación institucional (@unibe.edu.do)
- ✅ Control de acceso basado en roles (RBAC)
- ✅ Cifrado en tránsito y en reposo

### Compatibilidad
- 📱 Progressive Web App (PWA)
- �� Responsive Design
- 📲 Capacitor para iOS/Android (futuro)

---

## 📁 Estructura del Proyecto

```
/unibe-nopay
├── app/                          # Next.js App Router
│   ├── dashboard/                # Dashboard principal
│   ├── landing/                  # Landing page pública
│   ├── auth/                     # Autenticación
│   ├── modules/                  # Módulos principales
│   │   ├── academics/            # Módulo académico
│   │   ├── administration/       # Módulo administrativo
│   │   ├── communication/        # Módulo de comunicación
│   │   └── life/perdidosya/      # Vida estudiantil
│   └── layout.tsx
├── modules/                      # Lógica de negocio por módulo
│   ├── academics/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   ├── administration/
│   ├── communication/
│   └── life/perdidosya/
├── services/                     # Servicios compartidos
│   └── shared/
│       ├── AuthService.ts        # Autenticación centralizada
│       ├── FirestoreService.ts   # Operaciones CRUD
│       ├── NotificationService.ts # Notificaciones push
│       └── StorageService.ts     # Gestión de archivos
├── components/                   # Componentes globales
│   ├── ui/                       # UI base (shadcn)
│   ├── unibe-navbar.tsx          # Navbar unificado
│   └── footer.tsx
├── hooks/                        # Custom React Hooks
│   └── useUnibeAuth.ts           # Hook de autenticación
├── lib/                          # Utilidades
│   └── firebase.ts               # Config Firebase
├── docs/                         # Documentación
│   ├── technical/                # Docs técnicas
│   ├── api/                      # API Reference
│   └── user-guides/              # Guías de usuario
└── public/                       # Assets estáticos
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18.x o superior
- pnpm (recomendado) o npm
- Cuenta de Firebase
- Correo institucional UNIBE (para desarrollo)

### Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Hector-hub/perdidosya.git
   cd perdidosya
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   # o
   npm install
   ```

3. **Configurar variables de entorno:**

   Crear archivo `.env.local`:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key"
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_auth_domain"
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_storage_bucket"
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
   NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="your_measurement_id"
   
   # Base URL
   NEXT_PUBLIC_BASE_URL="http://localhost:3000"
   ```

4. **Iniciar servidor de desarrollo:**
   ```bash
   pnpm dev
   # o
   npm run dev
   ```

5. **Abrir en navegador:**
   [http://localhost:3000](http://localhost:3000)

---

## 🎯 Guía de Uso

### Autenticación

1. **Registro:**
   - Usar correo institucional (@unibe.edu.do)
   - Crear contraseña segura (mínimo 6 caracteres)
   - Verificar correo electrónico

2. **Inicio de Sesión:**
   - Email y contraseña
   - O Google OAuth (cuenta institucional)

### Roles y Permisos

| Rol | Académico | Administrativo | Comunicación | Vida Estudiantil |
|-----|-----------|----------------|--------------|------------------|
| `student` | ✅ | ❌ | ✅ | ✅ |
| `teacher` | ✅ | ❌ | ✅ | ✅ |
| `admin` | ✅ | ✅ | ✅ | ✅ |
| `staff` | ❌ | ✅ | ✅ | ✅ |

---

## 📊 Estado del Proyecto

### Fases Completadas ✅

- ✅ **Fase 1:** Planificación e inicio (03-17 Oct)
- ✅ **Fase 2:** Análisis y diseño (20 Oct - 14 Nov)
- 🔄 **Fase 3:** Desarrollo (17 Nov - 19 Dic) - **EN PROGRESO**

### Implementado

- ✅ Arquitectura modular
- ✅ Sistema de autenticación con roles
- ✅ Servicios compartidos (Auth, Firestore, Notifications, Storage)
- ✅ Módulo Académico (con datos mock)
- ✅ Dashboard unificado
- ✅ Navbar responsive con roles
- ✅ Landing page pública
- ✅ Integración de PerdidosYa como submódulo

### En Desarrollo 🚧

- 🚧 Módulo Administrativo
- 🚧 Módulo de Comunicación
- 🚧 Sistema de notificaciones push completo
- 🚧 Integración con APIs Legacy de UNIBE

### Próximamente 📅

- Fase 4: Pruebas (02-23 Ene 2026)
- Fase 5: Despliegue (26 Ene - 13 Feb 2026)
- Fase 6: Capacitación y Go-Live (16-28 Feb 2026)

---

## 📖 Documentación

- **[Documentación Técnica](/docs/technical/README.md)** - Arquitectura, servicios, deployment
- **[API Reference](/docs/api/README.md)** - Referencia completa de APIs y servicios
- **[Guía de Usuario](/docs/user-guides/README.md)** - Manual de uso para estudiantes y personal

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Iniciar servidor de desarrollo
pnpm build            # Build de producción
pnpm start            # Iniciar servidor de producción
pnpm lint             # Ejecutar linter

# Firebase
pnpm check-firebase   # Verificar configuración de Firebase
pnpm diagnostico      # Diagnóstico completo
```

---

## 🔐 Seguridad y Privacidad

### Cumplimiento Legal

Este proyecto cumple con:
- ✅ **Ley 172-13** - Protección de Datos Personales (República Dominicana)
- ✅ Políticas de privacidad institucionales
- ✅ Mejores prácticas de seguridad web

### Seguridad Implementada

- Autenticación obligatoria con email verificado
- Roles y permisos granulares
- Reglas de seguridad en Firestore y Storage
- HTTPS en todas las comunicaciones
- Sanitización de inputs
- Validación de archivos

---

## 🤝 Contribución

Este es un proyecto institucional de UNIBE. Para contribuir:

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abre un Pull Request

### Convenciones de Código

- Variables y funciones: `camelCase`
- Componentes: `PascalCase`
- Archivos de componentes: `PascalCase.tsx`
- Archivos de servicios: `ServiceName.ts`
- Documentar funciones con JSDoc

---

## 🐛 Reportar Problemas

Para reportar bugs o sugerir mejoras:
- **GitHub Issues:** [proyecto/issues](https://github.com/Hector-hub/perdidosya/issues)
- **Email:** soporte@unibe.edu.do

---

## 👥 Equipo de Desarrollo

Desarrollado con ❤️ por y para la comunidad de UNIBE

- **Project Lead:** [Nombre]
- **Development Team:** Estudiantes y profesores UNIBE
- **Institución:** Universidad Iberoamericana (UNIBE)

---

## 📄 Licencia

Copyright © 2025 Universidad Iberoamericana (UNIBE)  
Todos los derechos reservados.

Este proyecto es software propietario de la Universidad Iberoamericana.
Uso no autorizado está prohibido.

---

## 🔗 Enlaces Útiles

- **Sitio Web:** [https://perdidosya.web.app](https://perdidosya.web.app)
- **UNIBE Oficial:** [https://www.unibe.edu.do](https://www.unibe.edu.do)
- **Firebase Console:** [Firebase](https://console.firebase.google.com)
- **Next.js Docs:** [Next.js](https://nextjs.org/docs)

---

## 📞 Soporte

**Soporte Técnico:**
- 📧 Email: soporte@unibe.edu.do
- �� WhatsApp: +1 (809) XXX-XXXX
- 🏢 Oficina: Edificio Principal, 2do piso

**Horario:**
- Lunes a Viernes: 8:00 AM - 6:00 PM
- Sábados: 9:00 AM - 1:00 PM

---

## 🎓 Acerca de UNIBE

La Universidad Iberoamericana (UNIBE) es una institución de educación superior comprometida con la excelencia académica y la innovación tecnológica.

**Unibe noPay** es parte de nuestra visión de digitalización universitaria para mejorar la experiencia de toda nuestra comunidad.

---

**🚀 ¡Bienvenido a la comunidad digital de UNIBE!**
