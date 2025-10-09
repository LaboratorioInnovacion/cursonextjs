import Link from "next/link";
import { AuthButton } from "../components/AuthButton";
import { Button } from "../components/ui/button";
import { hasEnvVars } from "../lib/utils";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <div className="flex-1 w-full flex flex-col gap-20 items-center">
        {/* Header */}
        <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
          <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
            <div className="flex gap-5 items-center font-semibold">
              <Link href="/">Supabase Auth Template</Link>
            </div>
            {!hasEnvVars ? (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded-md text-sm">
                ⚠️ Configura las variables de entorno
              </div>
            ) : (
              <AuthButton />
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <div className="flex-1 flex flex-col gap-20 max-w-5xl p-5">
          <div className="text-center flex flex-col gap-8 items-center">
            <h1 className="text-4xl lg:text-6xl font-bold">
              Template de Autenticación
              <br />
              <span className="text-blue-600">Next.js + Supabase</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl">
              Un template completo con autenticación por email/contraseña, 
              middleware de protección de rutas y componentes listos para usar.
            </p>
            
            {hasEnvVars ? (
              <div className="flex gap-4">
                <Button asChild size="lg">
                  <Link href="/auth/sign-up">Crear Cuenta</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/auth/login">Iniciar Sesión</Link>
                </Button>
              </div>
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl">
                <h3 className="font-semibold text-blue-900 mb-3">
                  🚀 Primeros Pasos
                </h3>
                <ol className="list-decimal list-inside text-sm text-blue-800 space-y-2">
                  <li>Crea un proyecto en <a href="https://database.new" target="_blank" className="underline">Supabase</a></li>
                  <li>Copia las credenciales desde Configuración → API</li>
                  <li>Renombra <code className="bg-blue-100 px-2 py-1 rounded">.env.example</code> a <code className="bg-blue-100 px-2 py-1 rounded">.env.local</code></li>
                  <li>Actualiza las variables de entorno</li>
                  <li>Reinicia el servidor de desarrollo</li>
                </ol>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">🔐 Autenticación Completa</h3>
              <p className="text-sm text-gray-600">
                Login, registro, confirmación por email y reseteo de contraseña incluidos.
              </p>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">🛡️ Rutas Protegidas</h3>
              <p className="text-sm text-gray-600">
                Middleware automático que protege rutas y mantiene las sesiones sincronizadas.
              </p>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">🎨 UI Components</h3>
              <p className="text-sm text-gray-600">
                Componentes estilizados con Tailwind CSS y listos para personalizar.
              </p>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">📱 Responsive</h3>
              <p className="text-sm text-gray-600">
                Diseño adaptable que funciona perfectamente en desktop y móvil.
              </p>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">⚡ Next.js 15</h3>
              <p className="text-sm text-gray-600">
                Aprovecha todas las funcionalidades de Next.js incluyendo App Router.
              </p>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">🔄 SSR Ready</h3>
              <p className="text-sm text-gray-600">
                Funciona tanto en Client Components como Server Components.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-16">
          <p>
            Desarrollado con{" "}
            <a
              href="https://supabase.com"
              target="_blank"
              className="font-bold hover:underline"
              rel="noreferrer"
            >
              Supabase
            </a>
            {" "}y{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              className="font-bold hover:underline"
              rel="noreferrer"
            >
              Next.js
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}