import { prisma } from '../../../../../lib/prisma'
import { getUserFromToken } from '../../../../../lib/supabase'

export async function POST(req, { params }) {
  const token = req.headers.get('authorization')?.split(' ')[1]
  const user = await getUserFromToken(token)
  if (!user) return Response.json({ error: 'No autorizado' }, { status: 401 })

  const { userId } = await req.json()
  const taskId = parseInt(params.id)

  // Ensure only the owner can add collaborators
  const task = await prisma.task.findUnique({ where: { id: taskId } })
  if (!task) return Response.json({ error: 'Tarea no encontrada' }, { status: 404 })
  if (task.ownerId !== user.id) return Response.json({ error: 'Solo el dueño puede agregar colaboradores' }, { status: 403 })

  // Check if user is already assigned to this task
  const existingAssignment = await prisma.taskUser.findUnique({
    where: {
      taskId_userId: {
        taskId: taskId,
        userId: userId
      }
    }
  })

  if (existingAssignment) {
    return Response.json({ error: 'El usuario ya está asignado a esta tarea' }, { status: 400 })
  }

  // Create the assignment
  await prisma.taskUser.create({
    data: {
      taskId: taskId,
      userId: userId
    }
  })

  // Get the updated task with all users
  const updated = await prisma.task.findUnique({
    where: { id: taskId },
    include: {
      taskUsers: {
        include: {
          user: true
        }
      },
      owner: true
    }
  })

  return Response.json(updated)
}