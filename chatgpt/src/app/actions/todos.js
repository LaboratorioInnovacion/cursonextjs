"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Obtener todas las tareas
export async function getTodos() {
  return await prisma.Todo.findMany({
    include: { assignedTo: true },
    orderBy: { createdAt: "desc" },
  });
}

// Crear una nueva tarea con usuarios asignados
export async function addTodo(formData) {
  const title = formData.get("title");
  const userIds = formData.getAll("userIds"); // array de IDs de usuarios

  if (!title) return;

  await prisma.Todo.create({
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
  await prisma.Todo.update({
    where: { id },
    data: { completed: !completed },
  });
  revalidatePath("/todos");
}

// Eliminar tarea
export async function deleteTodo(id) {
  await prisma.Todo.delete({ where: { id } });
  revalidatePath("/todos");
}

// "use server";

// import { prisma } from "@/lib/prisma";
// import { createSupabaseServer } from "@/lib/supabaseServer";
// import { revalidatePath } from "next/cache";

// export async function getTodos() {
//   const supabase = createSupabaseServer();
//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) return [];

//   return await prisma.todo.findMany({
//     where: { userId: user.id },
//     orderBy: { createdAt: "desc" },
//   });
// }

// export async function addTodo(formData) {
//   const supabase = createSupabaseServer();
//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) throw new Error("Not authenticated");

//   const title = formData.get("title");
//   if (!title) return;

//   await prisma.todo.create({
//     data: { title, userId: user.id },
//   });

//   revalidatePath("/todos");
// }

// export async function toggleTodo(id, completed) {
//   const supabase = createSupabaseServer();
//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) throw new Error("Not authenticated");

//   await prisma.todo.update({
//     where: { id },
//     data: { completed: !completed },
//   });

//   revalidatePath("/todos");
// }

// export async function deleteTodo(id) {
//   const supabase = createSupabaseServer();
//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) throw new Error("Not authenticated");

//   await prisma.todo.delete({ where: { id } });
//   revalidatePath("/todos");
// }
