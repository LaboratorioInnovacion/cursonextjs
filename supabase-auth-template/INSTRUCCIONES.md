# 📋 INSTRUCCIONES DE USO

## 🚀 Cómo usar este template en un nuevo proyecto

### Método 1: Copia Manual
1. Copia toda la carpeta `supabase-auth-template` a tu ubicación deseada
2. Renómbrala como quieras (ej: `mi-app-auth`)
3. Sigue los pasos de configuración abajo

### Método 2: Uso como Base
1. Usa los archivos como referencia para agregar auth a un proyecto existente
2. Copia solo los archivos que necesites
3. Adapta las rutas de importación según tu estructura

## ⚙️ Configuración Paso a Paso

### 1. Configurar Supabase
- Ve a https://database.new
- Crea un nuevo proyecto
- Ve a Settings → API
- Copia Project URL y anon key

### 2. Variables de Entorno
```bash
# Renombra .env.example a .env.local
NEXT_PUBLIC_SUPABASE_URL=tu-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY=tu-key
```

### 3. Instalar Dependencias
```bash
npm install
```

### 4. Ejecutar
```bash
npm run dev
```

## 📁 Archivos Esenciales (No Modificar)

### Configuración Core:
- `lib/supabase/client.js` - Cliente browser
- `lib/supabase/server.js` - Cliente server  
- `lib/supabase/middleware.js` - Lógica middleware
- `middleware.js` - Interceptor de rutas
- `lib/utils.js` - Utilidades

### Componentes Base:
- `components/ui/*.jsx` - Componentes UI base
- `components/AuthButton.jsx` - Estado de auth
- `components/LogoutButton.jsx` - Cerrar sesión

## 🎨 Archivos Personalizables

### Formularios:
- `components/LoginForm.jsx` - Personaliza el login
- `components/SignUpForm.jsx` - Personaliza el registro

### Páginas:
- `app/page.jsx` - Página principal
- `app/auth/*/page.jsx` - Páginas de auth
- `app/protected/page.jsx` - Ejemplo de página protegida

### Estilos:
- `app/globals.css` - Variables CSS
- `tailwind.config.js` - Configuración Tailwind

## ⚡ Funciones Útiles

### Verificar si hay usuario:
```jsx
const supabase = await createClient();
const { data } = await supabase.auth.getClaims();
const user = data?.claims;
```

### Proteger página:
```jsx
if (!user) {
  redirect("/auth/login");
}
```

### Login/Signup:
```jsx
// Login
await supabase.auth.signInWithPassword({ email, password });

// Signup
await supabase.auth.signUp({ email, password });

// Logout
await supabase.auth.signOut();
```

## 🛡️ Rutas Protegidas Automáticas

El middleware protege automáticamente todas las rutas EXCEPTO:
- `/` (página principal)
- `/auth/*` (páginas de autenticación)
- Archivos estáticos (`_next/static`, imágenes, etc.)

Para agregar excepciones, modifica `middleware.js`.

## 🎯 Próximos Pasos

1. **Personalizar UI**: Cambia colores y estilos en `globals.css`
2. **Agregar rutas**: Crea nuevas páginas en `app/`
3. **Base de datos**: Configura tablas en Supabase
4. **Email templates**: Personaliza en panel de Supabase
5. **Deploy**: Sube a Vercel o tu plataforma preferida

## ❓ ¿Problemas?

- Verifica que las variables de entorno estén correctas
- Reinicia el servidor después de cambiar `.env.local`
- Revisa la consola del navegador para errores
- Comprueba que el proyecto de Supabase esté activo

¡Listo para desarrollar! 🚀