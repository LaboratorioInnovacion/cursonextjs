import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { AuthButton } from "../../components/AuthButton";

export default async function ProtectedPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="flex-1 w-full flex flex-col gap-12 p-6">
      {/* Header */}
      <nav className="w-full flex justify-between items-center py-4 border-b">
        <h1 className="text-2xl font-bold">Área Protegida</h1>
        <AuthButton />
      </nav>

      {/* Contenido principal */}
      <div className="flex flex-col gap-8">
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md flex gap-3 items-center">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Esta es una página protegida que solo pueden ver usuarios autenticados
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-2xl">Detalles del Usuario</h2>
          <div className="bg-gray-50 rounded-lg p-4 border overflow-x-auto">
            <pre className="text-xs font-mono whitespace-pre-wrap">
              {JSON.stringify(data.claims, null, 2)}
            </pre>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-2xl">Siguientes Pasos</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">🗃️ Configurar Base de Datos</h3>
              <p className="text-sm text-gray-600">
                Crea tablas en tu proyecto de Supabase y comienza a almacenar datos.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">🔐 Gestión de Roles</h3>
              <p className="text-sm text-gray-600">
                Implementa roles y permisos para diferentes tipos de usuarios.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">📧 Emails Personalizados</h3>
              <p className="text-sm text-gray-600">
                Personaliza los emails de autenticación en tu panel de Supabase.
              </p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">🎨 Estilizar UI</h3>
              <p className="text-sm text-gray-600">
                Personaliza los componentes de UI para que coincidan con tu marca.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}