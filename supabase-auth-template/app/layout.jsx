export const metadata = {
  title: "Supabase Auth Template",
  description: "Template de autenticación con Next.js y Supabase",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        margin: 0,
        padding: 0,
        backgroundColor: '#f9fafb'
      }}>
        {children}
      </body>
    </html>
  );
}