import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { PrismaClient } from '@prisma/client';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const prisma = new PrismaClient();

// POST - Agregar usuario a tarea
export async function POST(request, { params }) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'No authorization header' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const { email } = await request.json();

    if (!email?.trim()) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Verificar que el usuario puede modificar esta tarea
    const existingTask = await prisma.task.findFirst({
      where: {
        id,
        creatorId: user.id
      }
    });

    if (!existingTask) {
      return NextResponse.json({ error: 'Task not found or unauthorized' }, { status: 404 });
    }

    // Buscar o crear el usuario a agregar
    let userToAdd = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() }
    });

    if (!userToAdd) {
      // Crear usuario si no existe
      const userId = crypto.randomUUID();
      userToAdd = await prisma.user.create({
        data: {
          id: userId,
          email: email.trim().toLowerCase()
        }
      });
    }

    // Verificar si ya está asignado
    const existingAssignment = await prisma.taskUser.findUnique({
      where: {
        taskId_userId: {
          taskId: id,
          userId: userToAdd.id
        }
      }
    });

    if (existingAssignment) {
      return NextResponse.json({ error: 'User already assigned to this task' }, { status: 400 });
    }

    // Crear la asignación
    await prisma.taskUser.create({
      data: {
        taskId: id,
        userId: userToAdd.id
      }
    });

    // Obtener la tarea actualizada
    const updatedTask = await prisma.task.findUnique({
      where: { id },
      include: {
        creator: {
          select: { id: true, email: true, name: true }
        },
        assignees: {
          include: {
            user: {
              select: { id: true, email: true, name: true }
            }
          }
        }
      }
    });

    return NextResponse.json({ task: updatedTask });
  } catch (error) {
    console.error('Error adding user to task:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Remover usuario de tarea
export async function DELETE(request, { params }) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'No authorization header' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Verificar que el usuario puede modificar esta tarea
    const existingTask = await prisma.task.findFirst({
      where: {
        id,
        creatorId: user.id
      }
    });

    if (!existingTask) {
      return NextResponse.json({ error: 'Task not found or unauthorized' }, { status: 404 });
    }

    // Remover la asignación
    await prisma.taskUser.deleteMany({
      where: {
        taskId: id,
        userId
      }
    });

    // Obtener la tarea actualizada
    const updatedTask = await prisma.task.findUnique({
      where: { id },
      include: {
        creator: {
          select: { id: true, email: true, name: true }
        },
        assignees: {
          include: {
            user: {
              select: { id: true, email: true, name: true }
            }
          }
        }
      }
    });

    return NextResponse.json({ task: updatedTask });
  } catch (error) {
    console.error('Error removing user from task:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}