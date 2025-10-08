"use client";
import { supabase } from "@/lib/supabaseClient";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    await supabase.auth.signInWithOtp({ email });
    setSent(true);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {sent ? (
        <p>📧 Te enviamos un Magic Link a {email}</p>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <h1 className="text-2xl">Iniciar sesión</h1>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className="border p-2 w-64"
          />
          <button className="bg-blue-600 text-white p-2 w-full">
            Enviar Magic Link
          </button>
        </form>
      )}
    </div>
  );
}

// 'use client'
// import { useState } from 'react'
// import { supabase } from '@/lib/supabaseBrowserClient'

// export default function LoginPage() {
//   const [email, setEmail] = useState('')
//   const [msg, setMsg] = useState('')

//   const handleLogin = async (e) => {
//     e.preventDefault()
//     const { error } = await supabase.auth.signInWithOtp({ email })
//     setMsg(error ? error.message : '📩 Revisa tu email para continuar')
//   }

//   return (
//     <div className="flex flex-col items-center justify-center h-screen">
//       <form onSubmit={handleLogin} className="bg-gray-100 p-6 rounded">
//         <h1 className="text-xl font-bold mb-4">Iniciar sesión</h1>
//         <input
//           className="border p-2 rounded w-64 mb-3"
//           placeholder="tu@email.com"
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <button className="bg-blue-500 text-white px-4 py-2 rounded">
//           Enviar Magic Link
//         </button>
//         <p className="mt-3 text-sm text-gray-600">{msg}</p>
//       </form>
//     </div>
//   )
// }
