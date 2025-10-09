# 🚀 Template de Autenticación Next.js + Supabase

Un template completo y listo para usar que incluye autenticación por email/contraseña con Next.js 15 y Supabase.

## ✨ Características

- ✅ **Autenticación completa**: Login, registro, confirmación por email
- ✅ **Rutas protegidas**: Middleware automático de protección
- ✅ **SSR compatible**: Funciona en Client y Server Components
- ✅ **UI moderna**: Componentes estilizados con Tailwind CSS
- ✅ **Responsive**: Adaptable a desktop y móvil
- ✅ **TypeScript/JavaScript**: Compatible con ambos

## 🛠️ Instalación Rápida

### 1. Configurar Supabase

1. Crea un proyecto en [Supabase](https://database.new)
2. Ve a **Configuración → API**
3. Copia tu `Project URL` y `anon/public key`

### 2. Configurar Variables de Entorno

```bash
# Renombra .env.example a .env.local
cp .env.example .env.local
```

Actualiza `.env.local` con tus credenciales:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY=tu-clave-anon
```

### 3. Instalar Dependencias

```bash
npm install
# o
yarn install
# o
pnpm install
```

### 4. Ejecutar el Proyecto

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

¡Visita [http://localhost:3000](http://localhost:3000) y tu aplicación estará lista!

## 📁 Estructura del Proyecto

```
├── app/
│   ├── auth/
│   │   ├── login/page.jsx          # Página de login
│   │   ├── sign-up/page.jsx        # Página de registro
│   │   ├── sign-up-success/page.jsx # Confirmación de registro
│   │   └── confirm/route.js        # Confirmación de email
│   ├── protected/page.jsx          # Página protegida (ejemplo)
│   ├── layout.jsx                  # Layout principal
│   ├── page.jsx                    # Página de inicio
│   └── globals.css                 # Estilos globales
├── components/
│   ├── ui/                         # Componentes base de UI
│   │   ├── button.jsx
│   │   ├── input.jsx
│   │   ├── label.jsx
│   │   └── card.jsx
│   ├── AuthButton.jsx              # Botón de estado de auth
│   ├── LoginForm.jsx               # Formulario de login
│   ├── SignUpForm.jsx              # Formulario de registro
│   └── LogoutButton.jsx            # Botón de logout
├── lib/
│   ├── supabase/
│   │   ├── client.js               # Cliente para browser
│   │   ├── server.js               # Cliente para server
│   │   └── middleware.js           # Lógica del middleware
│   └── utils.js                    # Utilidades generales
├── middleware.js                   # Middleware de Next.js
├── .env.example                    # Ejemplo de variables de entorno
└── package.json
```

## 🔐 Cómo Usar la Autenticación

### En Client Components

```jsx
"use client";
import { createClient } from "../lib/supabase/client";

export function MyClientComponent() {
  const supabase = createClient();
  
  const handleSignUp = async () => {
    const { data, error } = await supabase.auth.signUp({
      email: 'user@example.com',
      password: 'password123'
    });
  };
}
```

### En Server Components

```jsx
import { createClient } from "../lib/supabase/server";

export default async function MyServerComponent() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;
  
  return <div>Usuario: {user?.email}</div>;
}
```

### Proteger Rutas Manualmente

```jsx
import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  
  if (!data?.claims) {
    redirect("/auth/login");
  }
  
  // Contenido protegido aquí
}
```

## 🔧 Personalización

### Cambiar Estilos

Los componentes usan Tailwind CSS. Puedes personalizar:

1. **Colores**: Modifica las variables CSS en `app/globals.css`
2. **Componentes**: Edita los archivos en `components/ui/`
3. **Layout**: Actualiza `app/layout.jsx`

### Agregar Nuevas Rutas Protegidas

1. Crea tu página en `app/tu-ruta/page.jsx`
2. El middleware automáticamente la protegerá
3. O usa verificación manual como se muestra arriba

### Configurar Email Templates

1. Ve a **Authentication → Email Templates** en tu panel de Supabase
2. Personaliza los templates de confirmación y reseteo de contraseña
3. Actualiza las URLs de redirección según sea necesario

## 📚 Funciones de Auth Disponibles

```javascript
// Registro
await supabase.auth.signUp({ email, password });

// Login
await supabase.auth.signInWithPassword({ email, password });

// Logout
await supabase.auth.signOut();

// Obtener usuario actual
await supabase.auth.getClaims();

// Resetear contraseña
await supabase.auth.resetPasswordForEmail(email);

// Login con Google (requiere configuración adicional)
await supabase.auth.signInWithOAuth({ provider: 'google' });
```

## 🚀 Deployment

### Vercel (Recomendado)

1. Pushea tu código a GitHub
2. Conecta tu repo en [Vercel](https://vercel.com)
3. Agrega las variables de entorno en la configuración del proyecto
4. Deploy automático

### Otras Plataformas

Asegúrate de configurar las variables de entorno:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY`

## 🔍 Troubleshooting

### Usuario no se mantiene logueado
- ✅ Verifica que las variables de entorno estén correctas
- ✅ Asegúrate de que el middleware esté configurado
- ✅ Revisa que las cookies no estén siendo bloqueadas

### Erreurs de CORS
- ✅ Agrega tu dominio a las URLs permitidas en Supabase
- ✅ Ve a **Authentication → Settings → Site URL**

### Email de confirmación no llega
- ✅ Revisa la carpeta de spam
- ✅ Verifica la configuración de email en Supabase
- ✅ Comprueba que el email template esté habilitado

## 📄 Licencia

Este template es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Si encuentras algún bug o tienes sugerencias, por favor abre un issue o envía un pull request.

---

¡Desarrollado con ❤️ para la comunidad de desarrolladores!