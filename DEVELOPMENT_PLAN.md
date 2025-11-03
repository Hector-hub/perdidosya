# 📋 Plan de Desarrollo - Módulos Unibe noPay

## 🎯 Objetivo

Desarrollar las funcionalidades completas de los 3 módulos principales con datos mock y roles diferenciados.

---

## 👥 Sistema de Roles y Permisos

### Roles Definidos:

1. **student** - Estudiante
2. **teacher** - Docente/Profesor
3. **admin** - Administrador
4. **staff** - Personal de Mantenimiento/Administrativo

### Permisos por Módulo:

| Módulo             | Student     | Teacher      | Admin        | Staff        |
| ------------------ | ----------- | ------------ | ------------ | ------------ |
| **Académico**      | ✅ Ver      | ✅ Ver       | ✅ Gestionar | ❌           |
| **Administrativo** | ❌          | ❌           | ✅ Gestionar | ✅ Ver/Crear |
| **Comunicación**   | ✅ Ver      | ✅ Ver/Crear | ✅ Gestionar | ✅ Ver       |
| **PerdidosYa**     | ✅ Completo | ✅ Completo  | ✅ Completo  | ✅ Completo  |

---

## 📚 Fase 1: Módulo Académico

### Funcionalidades por Rol:

#### **Estudiante** (student)

- ✅ Ver horario de clases semanal
- ✅ Consultar calificaciones por materia
- ✅ Ver historial académico
- ✅ Visualizar pensum de su carrera
- ✅ Descargar certificado de notas (mock PDF)
- ✅ Ver índice acumulado y créditos

#### **Docente** (teacher)

- ✅ Ver sus horarios de clases
- ✅ Ver lista de estudiantes por materia
- ✅ Consultar materias asignadas
- ✅ Ver calendario académico

#### **Administrador** (admin)

- ✅ Ver todos los horarios
- ✅ Gestionar calificaciones (mock)
- ✅ Ver estadísticas académicas
- ✅ Exportar reportes

### Componentes a Crear:

```
/modules/academics/
  ├── components/
  │   ├── ScheduleView.tsx      # Vista de horarios
  │   ├── GradesTable.tsx        # Tabla de calificaciones
  │   ├── AcademicHistoryCard.tsx # Historial
  │   ├── PensumViewer.tsx       # Visualizador de pensum
  │   ├── StudentList.tsx        # Lista de estudiantes (teacher)
  │   └── AcademicStats.tsx      # Estadísticas (admin)
  ├── services/
  │   └── AcademicService.ts     # ✅ Ya existe - ampliar
  └── types/
      └── index.ts               # ✅ Ya existe - ampliar
```

### Datos Mock:

- 3 estudiantes diferentes (distintas carreras, semestres)
- 2 docentes con materias asignadas
- 1 admin con vista completa

---

## 🔧 Fase 2: Módulo Administrativo

### Funcionalidades por Rol:

#### **Staff** (Personal de Mantenimiento)

- ✅ Ver tickets asignados
- ✅ Actualizar estado de tickets
- ✅ Subir fotos de progreso
- ✅ Marcar tickets como completados
- ✅ Ver historial de trabajo

#### **Administrador** (admin)

- ✅ Ver todos los tickets
- ✅ Asignar tickets a personal
- ✅ Ver estadísticas de mantenimiento
- ✅ Gestionar inventario
- ✅ Aprobar solicitudes administrativas
- ✅ Exportar reportes

#### **Estudiante/Docente**

- ❌ Sin acceso (solo vista de landing)

### Componentes a Crear:

```
/modules/administration/
  ├── components/
  │   ├── TicketList.tsx         # Lista de tickets
  │   ├── TicketDetail.tsx       # Detalle de ticket
  │   ├── CreateTicket.tsx       # Crear ticket
  │   ├── TicketStats.tsx        # Estadísticas
  │   ├── InventoryManager.tsx   # Gestión de inventario
  │   └── RequestForm.tsx        # Formulario de solicitudes
  ├── services/
  │   ├── TicketService.ts       # Servicio de tickets
  │   └── InventoryService.ts    # Servicio de inventario
  └── types/
      └── index.ts               # Tipos TypeScript
```

### Datos Mock:

- 15 tickets (5 pendientes, 7 en progreso, 3 completados)
- 3 personal de staff con tickets asignados
- 1 admin con vista completa
- 20 items de inventario

---

## 📢 Fase 3: Módulo de Comunicación

### Funcionalidades por Rol:

#### **Estudiante** (student)

- ✅ Ver avisos institucionales
- ✅ Filtrar por categoría
- ✅ Ver calendario de eventos
- ✅ Marcar avisos como leídos
- ✅ Suscribirse a categorías

#### **Docente** (teacher)

- ✅ Todo lo de estudiante +
- ✅ Crear avisos para sus estudiantes
- ✅ Publicar eventos de su facultad

#### **Administrador** (admin)

- ✅ Todo lo anterior +
- ✅ Crear avisos institucionales
- ✅ Gestionar todos los avisos
- ✅ Ver estadísticas de lectura
- ✅ Enviar notificaciones push masivas

#### **Staff**

- ✅ Ver avisos
- ✅ Recibir notificaciones

### Componentes a Crear:

```
/modules/communication/
  ├── components/
  │   ├── AnnouncementList.tsx   # Lista de avisos
  │   ├── AnnouncementCard.tsx   # Card de aviso
  │   ├── CreateAnnouncement.tsx # Crear aviso
  │   ├── EventCalendar.tsx      # Calendario de eventos
  │   ├── NotificationCenter.tsx # Centro de notificaciones
  │   └── CategoryFilter.tsx     # Filtros por categoría
  ├── services/
  │   ├── AnnouncementService.ts # Servicio de avisos
  │   └── EventService.ts        # Servicio de eventos
  └── types/
      └── index.ts               # Tipos TypeScript
```

### Datos Mock:

- 25 avisos (académicos, administrativos, eventos, deportes)
- 10 eventos en calendario
- Notificaciones por rol

---

## 🧪 Usuarios Mock para Testing

### 1. Estudiante - Juan Pérez

```typescript
{
  uid: "student-001",
  email: "juan.perez@unibe.edu.do",
  displayName: "Juan Pérez",
  role: "student",
  studentId: "2021-0123",
  career: "Ingeniería en Sistemas",
  semester: 6,
  department: "Ingeniería",
  isActive: true
}
```

### 2. Docente - María García

```typescript
{
  uid: "teacher-001",
  email: "maria.garcia@unibe.edu.do",
  displayName: "Dra. María García",
  role: "teacher",
  department: "Ingeniería",
  subjects: ["Programación III", "Base de Datos"],
  isActive: true
}
```

### 3. Administrador - Carlos Rodríguez

```typescript
{
  uid: "admin-001",
  email: "carlos.rodriguez@unibe.edu.do",
  displayName: "Carlos Rodríguez",
  role: "admin",
  department: "Administración",
  position: "Director de TI",
  isActive: true
}
```

### 4. Personal de Mantenimiento - Pedro Martínez

```typescript
{
  uid: "staff-001",
  email: "pedro.martinez@unibe.edu.do",
  displayName: "Pedro Martínez",
  role: "staff",
  department: "Mantenimiento",
  position: "Técnico en Mantenimiento",
  specialization: "Electricidad",
  isActive: true
}
```

---

## 🔄 Orden de Implementación

### Sprint 1: Setup y Académico (Actual)

1. ✅ Crear tipos TypeScript para todos los módulos
2. ✅ Implementar servicios mock
3. ✅ Crear componentes base del módulo académico
4. ✅ Implementar dashboards diferenciados por rol
5. ✅ Testing con usuarios mock

### Sprint 2: Administrativo

1. ✅ Tipos TypeScript para tickets e inventario
2. ✅ Servicios de tickets y asignación
3. ✅ Dashboard de staff
4. ✅ Dashboard de admin
5. ✅ Sistema de estados de tickets

### Sprint 3: Comunicación

1. ✅ Tipos TypeScript para avisos y eventos
2. ✅ Servicio de avisos con filtros
3. ✅ Calendario de eventos
4. ✅ Sistema de notificaciones
5. ✅ Dashboard diferenciado por rol

### Sprint 4: Integración

1. ✅ Unificar notificaciones entre módulos
2. ✅ Dashboard principal con widgets
3. ✅ Testing completo
4. ✅ Optimización y pulido

---

## 📊 Estructura de Datos Mock

### Académico

```typescript
// 3 estudiantes completos con horarios, calificaciones, historial
// 2 docentes con materias asignadas
// Datos realistas de UNIBE
```

### Administrativo

```typescript
// 15 tickets variados (A/C, plomería, electricidad, etc.)
// 3 técnicos de staff
// 20 items de inventario
// Estados: pendiente, asignado, en_progreso, completado, cancelado
```

### Comunicación

```typescript
// 25 avisos categorizados
// 10 eventos (conferencias, deportes, culturales)
// Filtros por: categoría, fecha, facultad
// Notificaciones por rol
```

---

## 🎨 UI/UX Considerations

### Colores por Módulo:

- **Académico**: Azul (`blue-600`)
- **Administrativo**: Naranja (`orange-600`)
- **Comunicación**: Púrpura (`purple-600`)
- **PerdidosYa**: Rosa (`pink-600`)

### Componentes Reutilizables:

- EmptyState
- LoadingSpinner
- StatCard
- DataTable
- FilterBar
- SearchInput
- StatusBadge
- ActionButton

---

## 🚀 Próximos Pasos Inmediatos

1. **Crear usuarios mock en AuthService**
2. **Implementar tipos TypeScript completos**
3. **Desarrollar servicios mock con datos realistas**
4. **Crear dashboards diferenciados**
5. **Implementar componentes reutilizables**

---

## ✅ Criterios de Éxito

- [ ] Cada rol ve información diferente
- [ ] Los mock data son realistas y variados
- [ ] Las transiciones entre vistas son suaves
- [ ] Los permisos se verifican correctamente
- [ ] La UI es consistente y profesional
- [ ] Todos los módulos son completamente navegables
- [ ] Los datos mock cubren casos reales de uso

---

**Inicio del desarrollo**: Ahora
**Duración estimada**: 4-6 horas de desarrollo
**Prioridad**: Alta
