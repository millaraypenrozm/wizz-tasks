# Wizz Life – Task Management API

Backend REST API para gestión de tareas de equipo. Construido con **NestJS**, **TypeORM** y **PostgreSQL**.

---

## Servicio desplegado

**URL:** https://wizz-tasks-api.onrender.com

---

## Probar la API

### Paso 1 — Descargar Postman

Descarga e instala Postman desde: https://www.postman.com/downloads/

### Paso 2 — Importar la colección

1. Abre Postman
2. Clic en **Import** (arriba a la izquierda)
3. Selecciona el archivo `wizz-tasks-postman.json` que está en la raíz de este repositorio
4. Clic en **Import**


### Paso 3 — Verificar la URL base

1. En Postman, abre la colección **"Wizz Life - Task API"**
2. Clic en los **tres puntos** → **Edit**
3. Ve a la pestaña **Variables**
4. Verifica que `baseUrl` tenga el valor:
```
https://wizz-tasks-api.onrender.com
```

### Paso 4 — Ejecutar los requests en orden

La colección guarda el token y el ID de tarea automáticamente entre requests. El orden es:

| #  |               Request                |               Descripción               |
|----|--------------------------------------|-----------------------------------------|
| 1  | `Signup`                             | Crea un usuario nuevo → guarda el token |
| 2  | `Signin`                             | Inicia sesión → actualiza el token      |
| 3  | `Crear tarea - Completa`             | Crea una tarea → guarda el taskId       |
| 4  | `Crear tarea - Solo título`          | Crea tarea mínima                       |
| 5  | `Listar tareas - Sin filtros`        | Lista todas las tareas                  |
| 6  | `Listar tareas - Filtrar por status` | Filtra por estado                       |
| 7  | `Listar tareas - Paginación y orden` | Prueba paginación                       |
| 8  | `Obtener tarea por ID`               | Detalle de una tarea                    |
| 9  | `Actualizar tarea - Cambiar status`  | Cambia el estado                        |
| 10 | `Actualizar tarea - Varios campos`   | Actualiza múltiples campos              |
| 11 | `Eliminar tarea`                     | Elimina la tarea                        |
| 12 | `Obtener tarea eliminada`            | Confirma que ya no existe (404)         |

También hay requests que **deben fallar** para probar validaciones:
- `Signup - Email duplicado` → debe responder `409`
- `Signup - Datos inválidos` → debe responder `400`
- `Signin - Contraseña incorrecta` → debe responder `401`
- `Crear tarea - Sin token` → debe responder `401`
- `Crear tarea - Título muy corto` → debe responder `400`
- `Obtener tarea - ID inexistente` → debe responder `404`

---

## Ejecutar con Docker

### Requisitos previos
- Docker Desktop instalado

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/wizz-tasks.git
cd wizz-tasks

# 2. Levantar los contenedores
docker-compose up --build
```

Docker levantará automáticamente:
- PostgreSQL en el puerto `5432`
- La API en el puerto `3000`

---

## Endpoints

Base URL: `https://wizz-tasks-api.onrender.com`

| Método  |     Ruta     | Auth |          Descripción           |
|---------|--------------|------|--------------------------------|
|  POST   | `/signup/`   |  ❌  | Registrar nuevo usuario        |
|  POST   | `/signin/`   |  ❌  | Iniciar sesión y obtener token |
|  GET    | `/tasks/`    |  ✅  | Listar tareas (con filtros)    |
|  POST   | `/tasks/`    |  ✅  | Crear nueva tarea              |
|  GET    | `/tasks/:id` |  ✅  | Detalle de una tarea           |
|  PATCH  | `/tasks/:id` |  ✅  | Actualizar una tarea           |
|  DELETE | `/tasks/:id` |  ✅  | Eliminar una tarea             |

### Filtros disponibles en GET /tasks/
```
GET /tasks/?status=pending&priority=high&page=1&limit=10&sortBy=createdAt&order=DESC
```

---

## Ejemplos de requests

### Registrar usuario
```json
POST /signup
{
  "name": "Juan Pérez",
  "email": "juan@test.com",
  "password": "123456"
}
```

### Iniciar sesión
```json
POST /signin
{
  "email": "juan@test.com",
  "password": "123456"
}
```
Responde con `{ "user": {...}, "token": "eyJ..." }`. Usa ese token en el header de los siguientes requests:
```
Authorization: Bearer eyJ...
```

### Crear tarea
```json
POST /tasks
Authorization: Bearer eyJ...

{
  "title": "Implementar autenticación",
  "description": "Crear signup, signin y guards",
  "priority": "high",
  "dueDate": "2025-12-31"
}
```

### Actualizar solo el estado
```json
PATCH /tasks/:id
Authorization: Bearer eyJ...

{
  "status": "in_progress"
}
```

---

## Stack técnico

| Tecnología |                    Rol                    |
|------------|-------------------------------------------|
|   NestJS   | Framework backend (Node.js + TypeScript)  |
|   TypeORM  | ORM para interactuar con la base de datos |
| PostgreSQL | Base de datos relacional                  |
|     JWT    | Autenticación con tokens                  |
|   bcrypt   | Hash seguro de contraseñas                |
|   Docker   | Contenedorización del servicio            |
|   Render   | Plataforma de despliegue                  |

---

## Variables de entorno

```env
DB_HOST=localhost         # Host de la base de datos
DB_PORT=5432              # Puerto PostgreSQL
DB_USERNAME=postgres      # Usuario de la BD
DB_PASSWORD=postgres      # Contraseña de la BD
DB_NAME=wizz_tasks        # Nombre de la base de datos
DB_SSL=false              # true solo en producción (Render)

JWT_SECRET=1234           # Clave secreta para firmar tokens JWT
JWT_EXPIRES_IN=7d         # Duración del token

PORT=3000                 # Puerto del servidor
```

---

## Decisiones técnicas

### NestJS
Elegido por su arquitectura modular, decoradores similares a Angular, integración nativa con TypeScript, y soporte robusto para JWT y TypeORM.

### TypeORM con `synchronize: true`
Para esta prueba técnica, `synchronize: true` crea/actualiza las tablas automáticamente basándose en las entidades. En producción real se usarían migraciones.

### UUID como primary key
Más seguro que IDs numéricos secuenciales (no se puede adivinar el ID del siguiente registro).

### JWT con Bearer Token
Estándar de la industria. El token se envía en el header `Authorization: Bearer <token>`.

### Usuarios solo ven sus propias tareas
Cada endpoint de tareas verifica que el `userId` del token coincida con el `userId` de la tarea.

### Bcrypt para contraseñas
Hash de una sola vía con 10 rondas de sal. Nunca se guarda la contraseña en texto plano.

### Lista blanca en ordenamiento
Los campos de `sortBy` se validan contra una lista permitida para prevenir inyección SQL.

---









