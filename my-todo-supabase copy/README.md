# My To-Do Supabase (Next.js + Prisma + Supabase Auth)

Proyecto sencillo con:
- Next.js (App Router, JSX)
- Prisma conectado a PostgreSQL (ej. Supabase)
- Supabase Auth para autenticación
- Sincronización automática de usuarios (endpoint `/api/auth/sync`)
- Seguridad: sólo dueño puede agregar colaboradores

## Pasos rápidos

1. Copiar `.env.example` a `.env.local` y completar variables:
   - DATABASE_URL (la URL de Postgres de Supabase)
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY (opcional para funciones admin)

2. Instalar dependencias:
   ```
   npm install
   ```

3. Generar cliente Prisma y migrar:
   ```
   npx prisma migrate dev --name init
   ```

4. Ejecutar:
   ```
   npm run dev
   ```

## Notas
- Después del registro/inicio de sesión la app llama a `/api/auth/sync` para crear/actualizar el usuario en la tabla `User`.
- Sólo el dueño de la tarea puede agregar colaboradores; esto se valida en el backend.