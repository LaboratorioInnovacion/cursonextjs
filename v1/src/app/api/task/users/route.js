import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { supabase } from '@/lib/supabase';

export async function POST(request) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const { taskId, email } = await request.json();

  // Crear usuario si no existe
  const targetUser = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email },
  });

  // Asignar usuario a la tarea
  const taskUser = await prisma.taskUser.create({
    data: {
      taskId,
      userId: targetUser.id,
    },
    include: {
      user: true,
      task: {
        include: {
          users: {
            include: {
              user: true,
            },
          },
        },
      },
    },
  });

  return NextResponse.json(taskUser.task);
}

export async function DELETE(request) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const taskId = searchParams.get('taskId');
  const userId = searchParams.get('userId');

  await prisma.taskUser.delete({
    where: {
      taskId_userId: {
        taskId,
        userId,
      },
    },
  });

  return NextResponse.json({ success: true });
}