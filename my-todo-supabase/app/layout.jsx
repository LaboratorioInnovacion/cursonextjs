export const metadata = {
  title: 'Mi Lista de Tareas',
  description: 'Aplicación simple de tareas con Next.js, Prisma y Supabase',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ 
        fontFamily: 'system-ui, -apple-system, sans-serif', 
        margin: 0,
        padding: 0,
        backgroundColor: '#f5f5f5',
        minHeight: '100vh'
      }}>
        {children}
      </body>
    </html>
  )
}