import Link from "next/link";
import { AuthButton } from "../components/AuthButton";
import { Button } from "../components/ui/button";
import { hasEnvVars } from "../lib/utils";

export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#f9fafb' }}>
      <div style={{ flex: 1, width: '100%', display: 'flex', flexDirection: 'column', gap: '3rem', alignItems: 'center' }}>
        {/* Header */}
        <nav style={{ 
          width: '100%', 
          display: 'flex', 
          justifyContent: 'center', 
          borderBottom: '1px solid #e5e7eb', 
          height: '4rem',
          backgroundColor: 'white'
        }}>
          <div style={{ 
            width: '100%', 
            maxWidth: '80rem', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '0 1.25rem', 
            fontSize: '0.875rem' 
          }}>
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', fontWeight: '600' }}>
              <Link href="/">Supabase Auth Template</Link>
            </div>
            {!hasEnvVars ? (
              <div style={{
                backgroundColor: '#fef3c7',
                border: '1px solid #fbbf24',
                color: '#92400e',
                padding: '0.5rem 1rem',
                borderRadius: '0.375rem',
                fontSize: '0.875rem'
              }}>
                ⚠️ Configura las variables de entorno
              </div>
            ) : (
              <AuthButton />
            )}
          </div>
        </nav>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3rem', maxWidth: '80rem', padding: '1.25rem' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 'bold', margin: 0 }}>
              Template de Autenticación
              <br />
              <span style={{ color: '#3b82f6' }}>Next.js + Supabase</span>
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#6b7280', maxWidth: '42rem', margin: 0 }}>
              Un template completo con autenticación por email/contraseña, 
              middleware de protección de rutas y componentes listos para usar.
            </p>
            
            {hasEnvVars ? (
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/auth/sign-up">
                  <Button size="lg">Crear Cuenta</Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline">Iniciar Sesión</Button>
                </Link>
              </div>
            ) : (
              <div style={{
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                maxWidth: '42rem'
              }}>
                <h3 style={{ fontWeight: '600', color: '#1e3a8a', marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>
                  🚀 Primeros Pasos
                </h3>
                <ol style={{ fontSize: '0.875rem', color: '#1e40af', listStyle: 'decimal', paddingLeft: '1rem', margin: 0 }}>
                  <li style={{ marginBottom: '0.5rem' }}>Crea un proyecto en <a href="https://database.new" target="_blank" style={{ textDecoration: 'underline' }}>Supabase</a></li>
                  <li style={{ marginBottom: '0.5rem' }}>Copia las credenciales desde Configuración → API</li>
                  <li style={{ marginBottom: '0.5rem' }}>Renombra .env.example a .env.local</li>
                  <li style={{ marginBottom: '0.5rem' }}>Actualiza las variables de entorno</li>
                  <li>Reinicia el servidor de desarrollo</li>
                </ol>
              </div>
            )}
          </div>

          {/* Features */}
          <div style={{ 
            display: 'grid', 
            gap: '1.5rem', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' 
          }}>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem', padding: '1.5rem', backgroundColor: 'white' }}>
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>🔐 Autenticación Completa</h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                Login, registro, confirmación por email y reseteo de contraseña incluidos.
              </p>
            </div>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem', padding: '1.5rem', backgroundColor: 'white' }}>
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>🛡️ Rutas Protegidas</h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                Middleware automático que protege rutas y mantiene las sesiones sincronizadas.
              </p>
            </div>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem', padding: '1.5rem', backgroundColor: 'white' }}>
              <h3 style={{ fontWeight: '600', marginBottom: '0.75rem', margin: '0 0 0.75rem 0' }}>🎨 UI Simplificada</h3>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: 0 }}>
                Componentes simples con CSS inline, sin dependencias externas.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ 
          width: '100%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          borderTop: '1px solid #e5e7eb', 
          textAlign: 'center', 
          fontSize: '0.75rem', 
          padding: '2rem 0',
          backgroundColor: 'white'
        }}>
          <p style={{ margin: 0 }}>
            Desarrollado con{" "}
            <a
              href="https://supabase.com"
              target="_blank"
              style={{ fontWeight: 'bold', textDecoration: 'underline' }}
              rel="noreferrer"
            >
              Supabase
            </a>
            {" "}y{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              style={{ fontWeight: 'bold', textDecoration: 'underline' }}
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