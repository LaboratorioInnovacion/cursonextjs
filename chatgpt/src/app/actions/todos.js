"use server";

import { prisma } from "@/lib/prisma";
import { createSupabaseServer } from "@/lib/supabaseServer";
import { revalidatePath } from "next/cache";

export async function getTodos() {
  const supabase = createSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  return await prisma.todo.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
}

export async function addTodo(formData) {
  const supabase = createSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const title = formData.get("title");
  if (!title) return;

  await prisma.todo.create({
    data: { title, userId: user.id },
  });

  revalidatePath("/todos");
}

export async function toggleTodo(id, completed) {
  const supabase = createSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  await prisma.todo.update({
    where: { id },
    data: { completed: !completed },
  });

  revalidatePath("/todos");
}

export async function deleteTodo(id) {
  const supabase = createSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  await prisma.todo.delete({ where: { id } });
  revalidatePath("/todos");
}
