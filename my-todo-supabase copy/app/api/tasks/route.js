// 📋 API DE GESTIÓN DE TAREAS
// Maneja operaciones CRUD para tareas del sistema
import { prisma } from '../../../lib/prisma'
import { getUserFromToken } from '../../../lib/supabase'

// 📡 ENDPOINT GET: /api/tasks
// Obtiene todas las tareas donde el usuario es propietario o colaborador
export async function GET(req) {
  // 🔐 AUTENTICACIÓN Y AUTORIZACIÓN
  const token = req.headers.get('authorization')?.split(' ')[1]
  const user = await getUserFromToken(token)
  if (!user) {
    return Response.json({ error: 'No autorizado' }, { status: 401 })
  }

  try {
    // 🔍 CONSULTA COMPLEJA CON MÚLTIPLES RELACIONES
    // Busca tareas donde el usuario es propietario O colaborador
    const tasks = await prisma.task.findMany({
      where: {
        OR: [                                    // 🔀 Operador lógico OR
          { ownerId: user.id },                 // ✅ Usuario es propietario
          { 
            taskUsers: {                        // ✅ Usuario es colaborador
              some: { userId: user.id }         // 🎯 'some' = existe al menos uno
            }
          }
        ]
      },
      include: {                               // 🔗 JOIN con tablas relacionadas
        owner: {                               // 👤 Información del propietario
          select: { 
            id: true, 
            email: true                        // 📧 Solo campos necesarios
          }
        },
        taskUsers: {                           // 👥 Lista de colaboradores
          include: {
            user: {                            // 🔗 Datos del usuario colaborador
              select: { 
                id: true, 
                email: true 
              }
            }
          }
        }
      },
      orderBy: {                               // 📊 Ordenamiento
        createdAt: 'desc'                      // 🕐 Más recientes primero
      }
    })

    // 🔄 TRANSFORMACIÓN DE DATOS PARA EL FRONTEND
    // Aplana la estructura taskUsers.user -> users para compatibilidad
    const transformedTasks = tasks.map(task => ({
      ...task,                                 // 📋 Copia todos los campos de la tarea
      users: task.taskUsers.map(tu => tu.user) // 👥 Convierte estructura anidada
    }))

    // ✅ RESPUESTA EXITOSA
    return Response.json(transformedTasks)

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
        ownerId: user.id,                      // 👤 Usuario autenticado como propietario
        completed: false                       // ⏳ Nueva tarea siempre pendiente
      },
      include: {                               // 🔗 Incluye datos relacionados
        owner: {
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