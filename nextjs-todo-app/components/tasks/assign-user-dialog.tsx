"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus } from "lucide-react"
import { assignTask } from "@/app/actions/tasks"
import { useRouter } from "next/navigation"

interface User {
  id: string
  name: string | null
  email: string
}

interface AssignUserDialogProps {
  taskId: string
  currentAssigneeId: string | null
  users: User[]
}

export function AssignUserDialog({ taskId, currentAssigneeId, users }: AssignUserDialogProps) {
  const [open, setOpen] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState<string>(currentAssigneeId || "none")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setSelectedUserId(currentAssigneeId || "none")
  }, [currentAssigneeId])

  const handleAssign = async () => {
    setLoading(true)
    await assignTask(taskId, selectedUserId === "none" ? null : selectedUserId)
    setOpen(false)
    setLoading(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <UserPlus className="h-4 w-4 mr-2" />
          Asignar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Asignar Tarea</DialogTitle>
          <DialogDescription>Selecciona un usuario para asignar esta tarea</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Select value={selectedUserId} onValueChange={setSelectedUserId} disabled={loading}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un usuario" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin asignar</SelectItem>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  {user.name || user.email}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button onClick={handleAssign} disabled={loading}>
              {loading ? "Asignando..." : "Asignar"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
