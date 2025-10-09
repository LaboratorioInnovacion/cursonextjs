import "./globals.css";

export const metadata = {
  title: "Supabase Auth Template",
  description: "Template de autenticación con Next.js y Supabase",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}