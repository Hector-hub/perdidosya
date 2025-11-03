# 🔐 Credenciales Mock - Unibe noPay

## 👤 Usuarios de Prueba

Para probar la plataforma con diferentes roles, usa estas credenciales:

---

## 🎓 **ESTUDIANTES**

### Juan Pérez Díaz

- **Email**: `juan.perez@unibe.edu.do`
- **Contraseña**: `student123`
- **Rol**: Estudiante
- **Matrícula**: 2021-0123
- **Carrera**: Ingeniería en Sistemas
- **Semestre**: 6to
- **Departamento**: Ingeniería

**Acceso a**:

- ✅ Módulo Académico (completo)
- ✅ Módulo de Comunicación (vista)
- ✅ PerdidosYa (completo)
- ❌ Módulo Administrativo

---

### Ana Martínez López

- **Email**: `ana.martinez@unibe.edu.do`
- **Contraseña**: `student123`
- **Rol**: Estudiante
- **Matrícula**: 2022-0456
- **Carrera**: Medicina
- **Semestre**: 4to
- **Departamento**: Ciencias de la Salud

---

### Carlos Gómez Santos

- **Email**: `carlos.gomez@unibe.edu.do`
- **Contraseña**: `student123`
- **Rol**: Estudiante
- **Matrícula**: 2020-0789
- **Carrera**: Administración de Empresas
- **Semestre**: 8vo
- **Departamento**: Administración

---

## 👨‍🏫 **DOCENTES**

### Dra. María García Fernández

- **Email**: `maria.garcia@unibe.edu.do`
- **Contraseña**: `teacher123`
- **Rol**: Docente
- **ID Empleado**: DOC-2018-045
- **Departamento**: Ingeniería
- **Materias**: Programación III, Base de Datos

**Acceso a**:

- ✅ Módulo Académico (vista de docente)
- ✅ Módulo de Comunicación (crear avisos)
- ✅ PerdidosYa (completo)
- ❌ Módulo Administrativo

---

### Dr. Roberto Sánchez Cruz

- **Email**: `roberto.sanchez@unibe.edu.do`
- **Contraseña**: `teacher123`
- **Rol**: Docente
- **ID Empleado**: DOC-2015-023
- **Departamento**: Ciencias de la Salud
- **Materias**: Anatomía, Fisiología

---

## 👔 **ADMINISTRADORES**

### Carlos Rodríguez Jiménez

- **Email**: `carlos.rodriguez@unibe.edu.do`
- **Contraseña**: `admin123`
- **Rol**: Administrador
- **ID Empleado**: ADM-2017-001
- **Departamento**: Administración
- **Posición**: Director de TI

**Acceso a**:

- ✅ Módulo Académico (gestión completa)
- ✅ Módulo Administrativo (gestión completa)
- ✅ Módulo de Comunicación (gestión completa)
- ✅ PerdidosYa (completo)

---

### Laura Fernández Méndez

- **Email**: `laura.fernandez@unibe.edu.do`
- **Contraseña**: `admin123`
- **Rol**: Administrador
- **ID Empleado**: ADM-2019-003
- **Departamento**: Tecnología
- **Posición**: Coordinadora de Sistemas

---

## 🔧 **PERSONAL DE MANTENIMIENTO (STAFF)**

### Pedro Martínez Valdez

- **Email**: `pedro.martinez@unibe.edu.do`
- **Contraseña**: `staff123`
- **Rol**: Personal de Mantenimiento
- **ID Empleado**: MAN-2020-012
- **Departamento**: Mantenimiento
- **Especialización**: Electricidad

**Acceso a**:

- ❌ Módulo Académico
- ✅ Módulo Administrativo (tickets asignados)
- ✅ Módulo de Comunicación (vista)
- ✅ PerdidosYa (completo)

---

### José Ramírez Ortiz

- **Email**: `jose.ramirez@unibe.edu.do`
- **Contraseña**: `staff123`
- **Rol**: Personal de Mantenimiento
- **ID Empleado**: MAN-2019-008
- **Departamento**: Mantenimiento
- **Especialización**: Plomería

---

### Miguel López Herrera

- **Email**: `miguel.lopez@unibe.edu.do`
- **Contraseña**: `staff123`
- **Rol**: Personal de Mantenimiento
- **ID Empleado**: MAN-2021-015
- **Departamento**: Mantenimiento
- **Especialización**: Aire Acondicionado

---

## 📊 Resumen de Contraseñas

| Rol               | Contraseña   |
| ----------------- | ------------ |
| **Estudiante**    | `student123` |
| **Docente**       | `teacher123` |
| **Administrador** | `admin123`   |
| **Personal**      | `staff123`   |

---

## 🧪 Cómo Usar

### Método 1: Login Normal

1. Ve a `/auth/login`
2. Ingresa uno de los correos de arriba
3. Usa la contraseña correspondiente al rol
4. ¡Explora el sistema!

### Método 2: Desarrollo (próximamente)

```typescript
// En tu código de desarrollo
import { MOCK_USERS, MOCK_CREDENTIALS } from "@/lib/mock-users";

// Obtener usuario mock
const student = MOCK_USERS.student1;
const teacher = MOCK_USERS.teacher1;
```

---

## 🎯 Casos de Uso para Testing

### Probar Vista de Estudiante

**Login**: `juan.perez@unibe.edu.do` / `student123`

- Ver horarios de clase
- Consultar calificaciones
- Revisar historial académico
- Ver avisos y eventos

### Probar Vista de Docente

**Login**: `maria.garcia@unibe.edu.do` / `teacher123`

- Ver horarios de materias asignadas
- Ver lista de estudiantes
- Crear avisos para estudiantes
- Ver calendario académico

### Probar Vista de Administrador

**Login**: `carlos.rodriguez@unibe.edu.do` / `admin123`

- Gestionar todos los módulos
- Ver estadísticas globales
- Asignar tickets de mantenimiento
- Crear avisos institucionales

### Probar Vista de Personal

**Login**: `pedro.martinez@unibe.edu.do` / `staff123`

- Ver tickets asignados
- Actualizar estado de tickets
- Reportar progreso de trabajo
- Ver historial de mantenimiento

---

## 🔒 Nota de Seguridad

**⚠️ IMPORTANTE**: Estas son credenciales mock solo para desarrollo.

- ❌ NO usar en producción
- ❌ NO contienen datos reales
- ✅ Solo para testing local
- ✅ Todas las contraseñas son temporales

---

## 📝 Avatares

Todos los usuarios tienen avatares generados automáticamente usando DiceBear API:

- URL: `https://api.dicebear.com/7.x/avataaars/svg?seed={nombre}`
- Estilo: Avataaars
- Único por usuario

---

**Última actualización**: 31 de Octubre, 2025
