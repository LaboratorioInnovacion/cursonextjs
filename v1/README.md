# Todo App - Gestión de Tareas

Una aplicación moderna de gestión de tareas construida con Next.js, Prisma ORM, y Supabase. Permite autenticación con magic links y gestión colaborativa de tareas con múltiples usuarios.

## 🚀 Características

- **Autenticación sin contraseña**: Magic links con Supabase
- **Gestión colaborativa**: Las tareas pueden ser asignadas a múltiples usuarios
- **Filtros avanzados**: Buscar y filtrar tareas por estado, prioridad, asignación
- **Prioridades**: Cuatro niveles de prioridad (Baja, Media, Alta, Urgente)
- **Fechas límite**: Gestión de fechas con notificaciones de vencimiento
- **Interfaz moderna**: UI responsiva con Tailwind CSS
- **Base de datos robusta**: PostgreSQL con Prisma ORM

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de datos**: PostgreSQL con Prisma ORM
- **Autenticación**: Supabase Auth (Magic Links)
- **Iconos**: Lucide React

## 📋 Prerequisitos

- Node.js 18+ 
- PostgreSQL database
- Cuenta de Supabase

## 🚀 Instalación

1. **Clona el repositorio:**
```bash
git clone <repository-url>
cd todo-app
```

2. **Instala las dependencias:**
```bash
npm install
```

3. **Configura las variables de entorno:**
```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
DATABASE_URL="postgresql://username:password@localhost:5432/database"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. **Configura la base de datos:**
```bash
npx prisma generate
npx prisma db push
```

5. **Ejecuta la aplicación:**
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📊 Estructura de la base de datos

### User
- `id`: UUID único
- `email`: Email del usuario
- `name`: Nombre (opcional)
- `createdAt`, `updatedAt`: Timestamps

### Task
- `id`: UUID único
- `title`: Título de la tarea
- `description`: Descripción (opcional)
- `completed`: Estado de completado
- `priority`: LOW | MEDIUM | HIGH | URGENT
- `dueDate`: Fecha límite (opcional)
- `creatorId`: ID del creador
- `createdAt`, `updatedAt`: Timestamps

### TaskUser (Tabla de relación)
- Relación muchos-a-muchos entre tareas y usuarios
- Permite asignar múltiples usuarios a una tarea

## 🎯 Funcionalidades principales

### Autenticación
- Login sin contraseña con magic links
- Gestión automática de sesiones
- Redirección automática post-autenticación

### Gestión de tareas
- Crear tareas con título, descripción, prioridad y fecha límite
- Asignar múltiples usuarios a cada tarea
- Marcar tareas como completadas
- Eliminar tareas (solo el creador)

### Filtros y búsqueda
- Búsqueda por texto en título y descripción
- Filtrar por estado (todas, pendientes, completadas, vencidas)
- Filtrar por prioridad
- Filtrar por asignación (asignadas a mí, creadas por mí, sin asignar)
- Ordenar por fecha, prioridad, título

### Gestión de usuarios
- Agregar usuarios existentes a tareas
- Crear usuarios automáticamente al asignar por email
- Remover usuarios de tareas

## 🔧 Scripts disponibles

- `npm run dev`: Ejecutar en modo desarrollo
- `npm run build`: Construir para producción
- `npm run start`: Ejecutar en producción
- `npm run lint`: Ejecutar linter

## 📱 Componentes principales

### Components
- `AuthForm`: Formulario de autenticación
- `Header`: Barra de navegación con estadísticas
- `TaskForm`: Formulario para crear tareas
- `TaskCard`: Tarjeta individual de tarea
- `TaskFilters`: Filtros y búsqueda

### API Routes
- `/api/auth`: Autenticación con magic links
- `/api/tasks`: CRUD de tareas
- `/api/tasks/[id]`: Operaciones específicas de tarea
- `/api/tasks/[id]/users`: Gestión de usuarios en tareas
- `/api/users`: Gestión de usuarios

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio con Vercel
2. Configura las variables de entorno
3. Despliega automáticamente

### Variables de entorno necesarias en producción:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.