"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function createTask(data: {
  title: string
  description: string
  priority: string
  dueDate: string
  creatorId: string
}) {
  await prisma.task.create({
    data: {
      title: data.title,
      description: data.description || null,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      creatorId: data.creatorId,
    },
  })

  revalidatePath("/dashboard")
}

export async function updateTaskStatus(taskId: string, status: string) {
  await prisma.task.update({
    where: { id: taskId },
    data: { status },
  })

  revalidatePath("/dashboard")
}

export async function deleteTask(taskId: string) {
  await prisma.task.delete({
    where: { id: taskId },
  })

  revalidatePath("/dashboard")
}

export async function assignTask(taskId: string, assigneeId: string | null) {
  await prisma.task.update({
    where: { id: taskId },
    data: { assigneeId },
  })

  revalidatePath("/dashboard")
}
