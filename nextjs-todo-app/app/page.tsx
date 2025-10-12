import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Users, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center space-y-8">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white text-2xl font-bold">
            T
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-slate-900 text-balance">
              Gestiona tus tareas de forma colaborativa
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto text-pretty">
              Crea, asigna y organiza tareas con tu equipo. Mantén todo bajo control en un solo lugar.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/register">Comenzar Gratis</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <CheckCircle2 className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Organiza tus tareas</h3>
              <p className="text-slate-600 text-sm">Crea y gestiona tareas con prioridades y fechas límite</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <Users className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Colabora en equipo</h3>
              <p className="text-slate-600 text-sm">Asigna tareas a miembros del equipo y trabaja juntos</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <Calendar className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Seguimiento en tiempo real</h3>
              <p className="text-slate-600 text-sm">Monitorea el progreso y estado de todas tus tareas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
