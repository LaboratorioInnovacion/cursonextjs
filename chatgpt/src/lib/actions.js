"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Obtener todas las tareas
export async function getTodos() {
  return await prisma.todo.findMany({
    include: { assignedTo: true },
    orderBy: { createdAt: "desc" },
  });
}

// Crear una nueva tarea con usuarios asignados
export async function addTodo(formData) {
  const title = formData.get("title");
  const userIds = formData.getAll("userIds"); // array de IDs de usuarios

  if (!title) return;

  await prisma.todo.create({
    data: {
      title,
      assignedTo: {
        connect: userIds.map((id) => ({ id })),
      },
    },
  });

  revalidatePath("/todos");
}

// Cambiar estado de completado
export async function toggleTodo(id, completed) {
  await prisma.todo.update({
    where: { id },
    data: { completed: !completed },
  });
  revalidatePath("/todos");
}

// Eliminar tarea
export async function deleteTodo(id) {
  await prisma.todo.delete({ where: { id } });
  revalidatePath("/todos");
}
