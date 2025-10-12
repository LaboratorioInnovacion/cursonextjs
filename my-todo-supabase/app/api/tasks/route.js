// 📋 API DE GESTIÓN DE TAREAS
// Maneja operaciones CRUD para tareas del sistema
import { prisma } from '../../../lib/prisma'
import { getUserFromToken } from '../../../lib/supabase'

// 📡 ENDPOINT GET: /api/tasks
// Obtiene todas las tareas del usuario autenticado
export async function GET(req) {
  // 🔐 AUTENTICACIÓN Y AUTORIZACIÓN
  const token = req.headers.get('authorization')?.split(' ')[1]
  const user = await getUserFromToken(token)
  if (!user) {
    return Response.json({ error: 'No autorizado' }, { status: 401 })
  }

  try {
    // 🔍 CONSULTA SIMPLE - SOLO TAREAS DEL USUARIO
    const tasks = await prisma.task.findMany({
      where: {
        userId: user.id                        // ✅ Solo tareas del usuario autenticado
      },
      include: {                               // 🔗 Incluir datos del usuario
        user: {                                // 👤 Información del propietario
          select: { 
            id: true, 
            email: true                        // 📧 Solo campos necesarios
          }
        }
      },
      orderBy: {                               // 📊 Ordenamiento
        createdAt: 'desc'                      // 🕐 Más recientes primero
      }
    })

    // ✅ RESPUESTA EXITOSA - Sin transformación necesaria
    return Response.json(tasks)

  } catch (error) {
    // ❌ MANEJO DE ERRORES
    console.error('Error obteniendo tareas:', error)
    return Response.json({ 
      error: 'Error interno del servidor' 
    }, { status: 500 })
  }
}

// 📡 ENDPOINT POST: /api/tasks
// Crea una nueva tarea con el usuario autenticado como propietario
export async function POST(req) {
  // 🔐 AUTENTICACIÓN Y AUTORIZACIÓN
  const token = req.headers.get('authorization')?.split(' ')[1]
  const user = await getUserFromToken(token)
  if (!user) {
    return Response.json({ error: 'No autorizado' }, { status: 401 })
  }

  try {
    // 📥 EXTRACCIÓN Y VALIDACIÓN DE DATOS
    const data = await req.json()
    
    // ✅ VALIDACIÓN BÁSICA
    if (!data.title || data.title.trim().length === 0) {
      return Response.json({ 
        error: 'El título es requerido' 
      }, { status: 400 })
    }

    // ➕ CREACIÓN DE LA NUEVA TAREA
    const newTask = await prisma.task.create({
      data: { 
        title: data.title.trim(),              // 📝 Título sin espacios extra
        description: data.description || null, // 📄 Descripción opcional
        userId: user.id,                       // 👤 Usuario autenticado como propietario
        completed: false                       // ⏳ Nueva tarea siempre pendiente
      },
      include: {                               // 🔗 Incluye datos relacionados
        user: {
          select: { id: true, email: true }
        }
      }
    })

    // ✅ RESPUESTA EXITOSA
    return Response.json({
      message: 'Tarea creada correctamente',
      task: newTask
    }, { status: 201 })

  } catch (error) {
    // ❌ MANEJO DE ERRORES
    console.error('Error creando tarea:', error)
    return Response.json({ 
      error: 'Error interno del servidor' 
    }, { status: 500 })
  }
}