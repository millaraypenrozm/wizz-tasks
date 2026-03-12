# Wizz Life – Task Management API

Backend REST API para gestión de tareas de equipo. Construido con **NestJS**, **TypeORM** y **PostgreSQL**.

---

## Stack técnico

| Tecnología | Rol |
|---|---|
| NestJS | Framework backend (Node.js + TypeScript) |
| TypeORM | ORM para interactuar con la base de datos |
| PostgreSQL | Base de datos relacional |
| JWT | Autenticación con tokens |
| bcrypt | Hash seguro de contraseñas |
| Docker | Contenedorización del servicio |

---

## Endpoints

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

## Ejecutar con Docker

### Requisitos previos
- Docker Desktop instalado

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/wizz-tasks.git
cd wizz-tasks

# 2. Levantar los contenedores (API + PostgreSQL)
docker-compose up --build

# Para correr en segundo plano:
docker-compose up --build -d

# Para detener:
docker-compose down
```

Docker levantará automáticamente:
- PostgreSQL en el puerto `5432`
- La API en el puerto `3000`

**No necesitas instalar PostgreSQL ni configurar nada más.**

---

## Variables de entorno

```env
DB_HOST=localhost         # Host de la base de datos
DB_PORT=5432              # Puerto PostgreSQL
DB_USERNAME=postgres      # Usuario de la BD
DB_PASSWORD=postgres      # Contraseña de la BD
DB_NAME=wizz_tasks        # Nombre de la base de datos
DB_SSL=false              # true solo en producción (Render)

JWT_SECRET=your_secret    # Clave secreta para firmar tokens JWT
JWT_EXPIRES_IN=7d         # Duración del token

PORT=3000                 # Puerto del servidor
```

---

## Ejemplos de uso

### Registrar usuario
```bash
curl -X POST http://localhost:3000/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan","email":"juan@test.com","password":"123456"}'
```

### Iniciar sesión
```bash
curl -X POST http://localhost:3000/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"juan@test.com","password":"123456"}'
# Responde con { token: "eyJ..." }
```

### Crear tarea (requiere token)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Authorization: Bearer eyJ..." \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi tarea","description":"Descripción","priority":"high","dueDate":"2025-12-31"}'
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

---

## Servicio desplegado

**URL:** https://wizz-tasks.onrender.com
