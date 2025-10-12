export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 20 }}>
        <h1 style={{ marginBottom: 20 }}>📝 To-Do Supabase</h1>
        {children}
      </body>
    </html>
  )
}