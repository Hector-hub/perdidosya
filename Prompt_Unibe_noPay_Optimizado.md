# 🧠 Prompt Maestro Optimizado para el Desarrollo – Proyecto **Unibe noPay**

## 📍 Contexto Inicial
Actualmente existe un proyecto web llamado **PerdidosYa!** (`https://perdidosya.web.app/`), desarrollado con **Next.js y Firebase**, que permite reportar y encontrar objetos perdidos.  
El objetivo es **transformar ese proyecto** en una aplicación más amplia llamada **Unibe noPay**, integrando el módulo PerdidosYa! dentro de un ecosistema universitario completo.

---

## 🎯 Propósito General
Desarrollar **Unibe noPay**, la aplicación integral oficial de la Universidad Iberoamericana (UNIBE), que centralice los servicios académicos, administrativos, de comunicación y vida estudiantil.  
La meta es mejorar la experiencia universitaria, optimizar procesos internos y fortalecer la comunicación institucional.

---

## 🧩 Estructura de Módulos Principales

### 1. Módulo Académico
**Objetivo:** Acceso rápido y transparente a la información académica.  
**Funciones:**
- Consulta de horarios por semestre.
- Visualización de calificaciones parciales y finales.
- Historial académico completo.
- Pensum interactivo (materias cursadas y pendientes).
- Integración futura con sistema **SIGA (APIs Legacy)**.

### 2. Módulo Administrativo
**Objetivo:** Digitalizar procesos operativos internos.  
**Funciones:**
- Reportes de mantenimiento preventivo (con fotos y estado).
- Inventario institucional y seguimiento.
- Formularios de solicitudes administrativas.
- Panel de control para el personal de mantenimiento y administración.

### 3. Módulo de Comunicación
**Objetivo:** Fortalecer la comunicación institucional.  
**Funciones:**
- Canal de avisos universitarios.
- Notificaciones push segmentadas por rol (estudiantes, docentes, administrativos).
- Panel de eventos institucionales.

### 4. Módulo Vida Estudiantil
**Objetivo:** Fomentar comunidad y servicios de apoyo estudiantil.  
**Submódulo:** **PerdidosYa Universitario**
- Reutiliza el código base de PerdidosYa!.
- Permite reportar y buscar objetos perdidos.
- Incluye fotos, ubicación y contacto directo.
- Filtrado por tipo de objeto o edificio.
- Integrado a Firebase con autenticación institucional.

---

## 🏗️ Arquitectura Técnica

**Frontend:**
- **Next.js 15**, **TypeScript**, **Tailwind CSS**
- **UI:** shadcn/ui, Radix UI, Framer Motion
- **Gestión de estado:** Context API o Zustand
- **Routing:** App Router de Next.js

**Backend / Cloud:**
- **Firebase** (Auth, Firestore, Storage, Cloud Functions, FCM)
- Integración futura con **APIs Legacy** de UNIBE vía gateway (Azure o AWS)

**Seguridad:**
- Cumplimiento de **Ley 172-13 (Protección de Datos Personales)**
- HTTPS, cifrado en tránsito y reposo
- Roles: `student`, `teacher`, `admin`

**Compatibilidad:**
- PWA + Capacitor (iOS y Android)

---

## ⚙️ Estructura de Carpetas

```
/unibe-nopay
 ├── /modules
 │    ├── /academics
 │    ├── /administration
 │    ├── /communication
 │    └── /life
 │         └── /perdidosya
 ├── /components
 ├── /contexts
 ├── /hooks
 ├── /services
 ├── /styles
 ├── /utils
 └── app.tsx
```

**Servicios comunes:**
- `AuthService.ts` → Login institucional + roles.  
- `FirestoreService.ts` → CRUD general.  
- `NotificationService.ts` → FCM.  
- `StorageService.ts` → Gestión de imágenes.  

---

## 📅 Plan de Implementación (EDT)

### 🧩 Fase 1: Inicio y Planificación (03–17 Oct)
- Crear acta de constitución del proyecto.
- Identificar stakeholders y riesgos.
- Configurar repositorio y CI/CD (GitHub Actions).
- Definir cronograma base.

### 🧠 Fase 2: Análisis y Diseño (20 Oct – 14 Nov)
- Documentar requisitos funcionales/no funcionales.
- Aprobar diseño UX/UI de alta fidelidad.
- Definir arquitectura (Firebase + APIs mock).

### 🛠️ Fase 3: Desarrollo (17 Nov – 19 Dic)
- Implementar los módulos Académico, Administrativo, Comunicación y PerdidosYa.
- Integrar autenticación unificada.
- Crear navegación principal y dashboard.

### 🧪 Fase 4: Pruebas (02 – 23 Ene)
- Unit tests, integración, carga y UAT.
- Documentar errores y corregirlos.

### 🚀 Fase 5: Despliegue (26 Ene – 13 Feb)
- Configurar entorno de producción.
- Desplegar en Firebase Hosting y tiendas (PWA / Capacitor).
- Validar estabilidad post-despliegue.

### 🎓 Fase 6: Capacitación y Go-Live (16 – 28 Feb)
- Crear manuales y tutoriales.
- Lanzamiento institucional y campaña de adopción.

---

## 🚨 Riesgos y Estrategias de Mitigación

| Riesgo | Descripción | Mitigación |
|--------|--------------|------------|
| **Integración de sistemas** | APIs Legacy sin documentación | Crear APIs simuladas y coordinar con TI UNIBE |
| **Retrasos institucionales** | Validaciones lentas | Reuniones semanales de seguimiento |
| **Baja adopción** | Falta de difusión | Campaña de lanzamiento y retroalimentación activa |

---

## 🔁 Estrategia de Trabajo Iterativo

> Divide el trabajo en pasos manejables:  
> 1. Genera la estructura base del proyecto.  
> 2. Implementa la navegación principal y el sistema de autenticación.  
> 3. Crea los módulos en orden: Académico → Administrativo → Comunicación → Vida Estudiantil.  
> 4. Integra notificaciones push y mocks de APIs.  
> 5. Prepara documentación en `/docs`.

---

## 🧱 Convenciones de Código y Git

- Variables y funciones en `camelCase`.  
- Componentes en `PascalCase`.  
- Commits separados por módulo con mensajes descriptivos.  
- Documentar cada función con JSDoc.  

---

## 🚀 Instrucción Final para el Agente

> Usa el código base de **PerdidosYa!** como punto de partida y refactorízalo dentro de `/modules/life/perdidosya`.  
> A partir de ahí, genera el proyecto completo **Unibe noPay**, manteniendo autenticación centralizada, estructura modular, y compatibilidad multiplataforma.  
> Prioriza estabilidad, coherencia visual, y documentación técnica clara.  
> Implementa mocks para las APIs Legacy mientras se establecen las conexiones oficiales.  

---

## ✅ Entregables Esperados

1. Estructura Next.js + Firebase configurada.  
2. Sistema de autenticación institucional.  
3. Navegación y dashboard funcional.  
4. Módulos completos (Académico, Administrativo, Comunicación, Vida Estudiantil).  
5. Sistema de notificaciones push y almacenamiento de imágenes.  
6. Documentación técnica en `/docs`.  

---

> 🧩 **Nota final:** El código debe ser modular, documentado, y compatible con CI/CD.  
> Priorizar accesibilidad, rendimiento y consistencia institucional.
