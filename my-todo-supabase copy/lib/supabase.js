// 🔐 CONFIGURACIÓN DEL CLIENTE SUPABASE
// Cliente para autenticación y manejo de sesiones
import { createClient } from '@supabase/supabase-js'

// 🌐 INICIALIZACIÓN DEL CLIENTE SUPABASE
// Usa variables de entorno públicas para la conexión
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,                    // 🌍 URL del proyecto Supabase
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY // 🔑 Clave pública/anónima
)

// 🛡️ FUNCIÓN HELPER PARA VALIDACIÓN DE TOKENS
// Extrae y valida el usuario desde un token JWT en rutas de servidor
export async function getUserFromToken(token) {
  if (!token) return null                          // ❌ Si no hay token, retorna null
  
  try {
    const res = await supabase.auth.getUser(token) // 🔍 Consulta el usuario del token
    return res?.data?.user ?? null                 // ✅ Retorna usuario o null si error
  } catch (error) {
    console.error('Error validating token:', error)
    return null                                    // ❌ En caso de error, retorna null
  }
}