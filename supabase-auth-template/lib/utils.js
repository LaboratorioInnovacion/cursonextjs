// Función simple para combinar clases CSS
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Verificar si las variables de entorno están configuradas
export const hasEnvVars =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY;