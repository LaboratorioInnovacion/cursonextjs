import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const dbUser = await prisma.user.findUnique({
    where: { email: user.email },
  });

  const tasks = await prisma.task.findMany({
    where: {
      users: {
        some: {
          userId: dbUser.id,
        },
      },
    },
    include: {
      users: {
        include: {
          user: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(tasks);
}

export async function POST(request) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { title } = await request.json();

  const dbUser = await prisma.user.findUnique({
    where: { email: user.email },
  });

  const task = await prisma.task.create({
    data: {
      title,
      users: {
        create: {
          userId: dbUser.id,
        },
      },
    },
    include: {
      users: {
        include: {
          user: true,
        },
      },
    },
  });

  return NextResponse.json(task);
}

export async function PATCH(request) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id, completed } = await request.json();

  const task = await prisma.task.update({
    where: { id },
    data: { completed },
    include: {
      users: {
        include: {
          user: true,
        },
      },
    },
  });

  return NextResponse.json(task);
}

export async function DELETE(request) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  await prisma.task.delete({
    where: { id },
  });

  return NextResponse.json({ success: true });
}
