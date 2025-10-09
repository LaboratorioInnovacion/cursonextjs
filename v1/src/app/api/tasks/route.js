import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { PrismaClient } from '@prisma/client';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const prisma = new PrismaClient();

// GET - Obtener todas las tareas del usuario
export async function GET(request) {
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

    // Asegurar que el usuario existe en la base de datos
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name || null,
      },
    });

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'all';
    const priority = searchParams.get('priority') || 'all';
    const assignment = searchParams.get('assignment') || 'all';
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'createdAt';

    let whereClause = {};

    // Filtros de estado
    if (status === 'completed') {
      whereClause.completed = true;
    } else if (status === 'pending') {
      whereClause.completed = false;
    } else if (status === 'overdue') {
      whereClause.completed = false;
      whereClause.dueDate = {
        lt: new Date()
      };
    }

    // Filtro de prioridad
    if (priority !== 'all') {
      whereClause.priority = priority;
    }

    // Filtro de búsqueda
    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Filtros de asignación
    if (assignment === 'assigned') {
      whereClause.assignees = {
        some: {
          userId: user.id
        }
      };
    } else if (assignment === 'created') {
      whereClause.creatorId = user.id;
    } else if (assignment === 'unassigned') {
      whereClause.assignees = {
        none: {}
      };
    } else {
      // Mostrar tareas creadas por el usuario o asignadas al usuario
      whereClause.OR = [
        { creatorId: user.id },
        { assignees: { some: { userId: user.id } } }
      ];
    }

    // Ordenamiento
    let orderBy = {};
    switch (sortBy) {
      case 'dueDate':
        orderBy = { dueDate: 'asc' };
        break;
      case 'priority':
        orderBy = { priority: 'desc' };
        break;
      case 'title':
        orderBy = { title: 'asc' };
        break;
      default:
        orderBy = { createdAt: 'desc' };
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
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
      },
      orderBy
    });

    return NextResponse.json({ tasks });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Crear nueva tarea
export async function POST(request) {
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

    const { title, description, priority, dueDate, assigneeIds } = await request.json();

    if (!title?.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    // Asegurar que el usuario existe en la base de datos
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name || null,
      },
    });

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        priority: priority || 'MEDIUM',
        dueDate: dueDate ? new Date(dueDate) : null,
        creatorId: user.id,
        assignees: {
          create: assigneeIds?.map(userId => ({
            userId
          })) || []
        }
      },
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

    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    console.error('Error creating task:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}