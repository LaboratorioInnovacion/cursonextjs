import { prisma } from '../../../../lib/prisma'
import { getUserFromToken } from '../../../../lib/supabase'

// GET - Obtener una tarea específica del usuario
export async function GET(req, { params }) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]
    const user = await getUserFromToken(token)
    if (!user) return Response.json({ error: 'No autorizado' }, { status: 401 })

    const taskId = parseInt(params.id)
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.id                        // ✅ Solo tareas del usuario
      },
      include: {
        user: {
          select: { id: true, email: true }
        }
      }
    })

    if (!task) {
      return Response.json({ error: 'Tarea no encontrada' }, { status: 404 })
    }

    return Response.json({ task })
  } catch (error) {
    console.error('Error al obtener tarea:', error)
    return Response.json({ error: 'Error interno' }, { status: 500 })
  }
}

// PUT - Actualizar una tarea del usuario
export async function PUT(req, { params }) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1]
    const user = await getUserFromToken(token)
    if (!user) return Response.json({ error: 'No autorizado' }, { status: 401 })

    const taskId = parseInt(params.id)
    const { title, description, completed } = await req.json()

    // Verificar que la tarea pertenece al usuario
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.id                        // ✅ Solo tareas del usuario
      }
    })

    if (!task) {
      return Response.json({ error: 'Tarea no encontrada o sin permisos' }, { status: 404 })
    }

    // Actualizar la tarea
    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(completed !== undefined && { completed })
      },
      include: {
        user: {
          select: { id: true, email: true }
        }
      }
    })

    return Response.json({ task: updatedTask })
  } catch (error) {
    console.error('Error al actualizar tarea:', error)
    return Response.json({ error: 'Error interno' }, { status: 500 })
  }
}

// 🗑️ ENDPOINT DELETE: /api/tasks/[id]
// Elimina una tarea específica (solo propietarios)
export async function DELETE(req, { params }) {
  try {
    // 🔐 AUTENTICACIÓN Y AUTORIZACIÓN
    const token = req.headers.get('authorization')?.split(' ')[1]
    const user = await getUserFromToken(token)
    if (!user) {
      return Response.json({ error: 'No autorizado' }, { status: 401 })
    }

    // 🔢 CONVERSIÓN Y VALIDACIÓN DEL ID
    const taskId = parseInt(params.id)
    if (isNaN(taskId)) {
      return Response.json({ error: 'ID de tarea inválido' }, { status: 400 })
    }

    // 🔍 VERIFICACIÓN DE EXISTENCIA Y PERMISOS
    // ⚠️ IMPORTANTE: Solo el usuario puede eliminar sus tareas
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.id                          // 🔒 Restricción estricta: solo el usuario
      }
    })

    if (!task) {
      return Response.json({ 
        error: 'Tarea no encontrada o no tienes permisos para eliminarla' 
      }, { status: 404 })
    }

    // 🗑️ ELIMINACIÓN SIMPLE
    // Como no hay relaciones complejas, eliminamos directamente la tarea
    await prisma.task.delete({
      where: { id: taskId }                      // 📋 Elimina la tarea
    })

    // ✅ RESPUESTA EXITOSA
    return Response.json({ 
      message: 'Tarea eliminada exitosamente',
      deletedTaskId: taskId,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    // ❌ MANEJO DE ERRORES
    console.error('Error al eliminar tarea:', error)
    
    // 🔍 VERIFICAR ERRORES ESPECÍFICOS
    if (error.code === 'P2025') {              // Error de Prisma: registro no encontrado
      return Response.json({ 
        error: 'Tarea no encontrada' 
      }, { status: 404 })
    }

    return Response.json({ 
      error: 'Error interno del servidor' 
    }, { status: 500 })
  }
}