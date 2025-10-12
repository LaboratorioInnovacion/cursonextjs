"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { deleteTask, updateTaskStatus } from "@/app/actions/tasks"
import { useRouter } from "next/navigation"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AssignUserDialog } from "./assign-user-dialog"

interface TaskCardProps {
  task: {
    id: string
    title: string
    description: string | null
    status: string
    priority: string
    dueDate: Date | null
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
  currentUserId: string
  users: Array<{
    id: string
    name: string | null
    email: string
  }>
}

const priorityColors = {
  low: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  high: "bg-red-100 text-red-800 border-red-200",
}

const statusColors = {
  pending: "bg-slate-100 text-slate-800 border-slate-200",
  "in-progress": "bg-blue-100 text-blue-800 border-blue-200",
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
}

const statusLabels = {
  pending: "Pendiente",
  "in-progress": "En Progreso",
  completed: "Completada",
}

export function TaskCard({ task, currentUserId, users }: TaskCardProps) {
  const router = useRouter()

  const handleDelete = async () => {
    if (confirm("¿Estás seguro de eliminar esta tarea?")) {
      await deleteTask(task.id)
      router.refresh()
    }
  }

  const handleStatusChange = async (newStatus: string) => {
    await updateTaskStatus(task.id, newStatus)
    router.refresh()
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg text-slate-900 line-clamp-2">{task.title}</h3>
          <Badge className={priorityColors[task.priority as keyof typeof priorityColors]} variant="outline">
            {task.priority === "low" ? "Baja" : task.priority === "medium" ? "Media" : "Alta"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        {task.description && <p className="text-sm text-slate-600 line-clamp-3 mb-4">{task.description}</p>}

        <div className="space-y-2 text-sm">
          {task.dueDate && (
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="h-4 w-4" />
              <span>{format(new Date(task.dueDate), "PPP", { locale: es })}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-slate-600">
            <User className="h-4 w-4" />
            <span>{task.assignee ? `Asignada a: ${task.assignee.name || task.assignee.email}` : "Sin asignar"}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-3 border-t gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Badge className={statusColors[task.status as keyof typeof statusColors]} variant="outline">
                {statusLabels[task.status as keyof typeof statusLabels]}
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => handleStatusChange("pending")}>Pendiente</DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange("in-progress")}>En Progreso</DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange("completed")}>Completada</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center gap-2">
          <AssignUserDialog taskId={task.id} currentAssigneeId={task.assignee?.id || null} users={users} />

          {task.creator.id === currentUserId && (
            <Button variant="ghost" size="sm" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 text-red-600" />
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}
