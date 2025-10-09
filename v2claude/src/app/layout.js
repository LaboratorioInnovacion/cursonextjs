import './globals.css';

export const metadata = {
  title: 'ToDo Colaborativo',
  description: 'Aplicación de tareas colaborativas con Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
// import "./globals.css";

// export const metadata = {
//   title: "Todo App - Gestión de Tareas",
//   description: "Aplicación de gestión de tareas con Next.js, Prisma y Supabase",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="es">
//       <body className="antialiased bg-gray-50 min-h-screen">
//         {children}
//       </body>
//     </html>
//   );
// }
