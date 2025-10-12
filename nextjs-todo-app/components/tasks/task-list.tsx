"use client"

import { TaskCard } from "./task-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Task {
  id: string
  title: string
  description: string | null
  status: string
  priority: string
  dueDate: Date | null
  createdAt: Date
  creator: {
    id: string
    name: string | null
    email: string
  }
  assignee: {
    id: string
    name: string | null
    email: string
  } | null
}

interface User {
  id: string
  name: string | null
  email: string
}

interface TaskListProps {
  tasks: Task[]
  currentUserId: string
  users: User[]
}

export function TaskList({ tasks, currentUserId, users }: TaskListProps) {
  const pendingTasks = tasks.filter((task) => task.status === "pending")
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress")
  const completedTasks = tasks.filter((task) => task.status === "completed")

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-4">
        <TabsTrigger value="all">Todas ({tasks.length})</TabsTrigger>
        <TabsTrigger value="pending">Pendientes ({pendingTasks.length})</TabsTrigger>
        <TabsTrigger value="in-progress">En Progreso ({inProgressTasks.length})</TabsTrigger>
        <TabsTrigger value="completed">Completadas ({completedTasks.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="all" className="mt-6">
        <TaskGrid tasks={tasks} currentUserId={currentUserId} users={users} />
      </TabsContent>

      <TabsContent value="pending" className="mt-6">
        <TaskGrid tasks={pendingTasks} currentUserId={currentUserId} users={users} />
      </TabsContent>

      <TabsContent value="in-progress" className="mt-6">
        <TaskGrid tasks={inProgressTasks} currentUserId={currentUserId} users={users} />
      </TabsContent>

      <TabsContent value="completed" className="mt-6">
        <TaskGrid tasks={completedTasks} currentUserId={currentUserId} users={users} />
      </TabsContent>
    </Tabs>
  )
}

function TaskGrid({ tasks, currentUserId, users }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p>No hay tareas en esta categoría</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} currentUserId={currentUserId} users={users} />
      ))}
    </div>
  )
}
