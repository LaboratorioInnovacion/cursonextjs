import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { TaskList } from "@/components/tasks/task-list"
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Ensure user exists in database
  let dbUser = await prisma.user.findUnique({
    where: { email: user.email! },
  })

  if (!dbUser) {
    dbUser = await prisma.user.create({
      data: {
        id: user.id,
        email: user.email!,
        name: user.user_metadata?.name || user.email!.split("@")[0],
      },
    })
  }

  // Get tasks created by or assigned to the user
  const tasks = await prisma.task.findMany({
    where: {
      OR: [{ creatorId: dbUser.id }, { assigneeId: dbUser.id }],
    },
    include: {
      creator: true,
      assignee: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
    },
    orderBy: {
      name: "asc",
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <DashboardHeader user={dbUser} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Mis Tareas</h1>
            <p className="text-slate-600 mt-1">Gestiona y organiza tus tareas del día</p>
          </div>
          <CreateTaskDialog userId={dbUser.id} />
        </div>

        <TaskList tasks={tasks} currentUserId={dbUser.id} users={users} />
      </main>
    </div>
  )
}
