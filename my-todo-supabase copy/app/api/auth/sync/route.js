// 🔄 API DE SINCRONIZACIÓN DE USUARIOS
// Sincroniza usuarios de Supabase Auth con la base de datos Prisma
import { prisma } from '../../../../lib/prisma'
import { supabase, getUserFromToken } from '../../../../lib/supabase'

// 📡 ENDPOINT POST: /api/auth/sync
// Crea o actualiza un usuario en la BD Prisma basado en Supabase Auth
export async function POST(req) {
  // 🔐 EXTRACCIÓN Y VALIDACIÓN DEL TOKEN
  const token = req.headers.get('authorization')?.split(' ')[1]  // 🎯 Extrae Bearer token
  if (!token) {
    return Response.json({ error: 'No token provided' }, { status: 401 })
  }

  // 👤 VALIDACIÓN DEL USUARIO VIA SUPABASE
  const user = await getUserFromToken(token)  // 🔍 Verifica token con Supabase
  if (!user) {
    return Response.json({ error: 'Token inválido o expirado' }, { status: 401 })
  }

  try {
    // 🔄 OPERACIÓN UPSERT (UPDATE + INSERT)
    // Actualiza si existe, crea si no existe
    const upsertedUser = await prisma.user.upsert({
      where: { 
        id: user.id                    // 🎯 Busca por ID de Supabase (UUID)
      },
      update: {                        // ✏️ Datos para actualizar usuario existente
        email: user.email,
        name: user.user_metadata?.full_name ?? user.email  // 📧 Usa email como fallback
      },
      create: {                        // ➕ Datos para crear nuevo usuario
        id: user.id,                   // 🆔 ID de Supabase como PK
        email: user.email,
        name: user.user_metadata?.full_name ?? user.email
      }
    })

    // ✅ RESPUESTA EXITOSA
    return Response.json({
      message: 'Usuario sincronizado correctamente',
      user: upsertedUser
    })

  } catch (error) {
    // ❌ MANEJO DE ERRORES
    console.error('Error sincronizando usuario:', error)
    return Response.json({ 
      error: 'Error interno del servidor' 
    }, { status: 500 })
  }
}