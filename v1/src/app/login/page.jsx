'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '../../../lib/supabase';
import AuthForm from '../../components/AuthForm';

export default function LoginPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        router.push('/');
        return;
      }
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (email) => {
    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      
      if (response.ok) {
        alert('¡Revisa tu email! Te hemos enviado un enlace mágico para iniciar sesión.');
      } else {
        throw new Error(data.error || 'Error al enviar el enlace');
      }
    } catch (error) {
      console.error('Error signing in:', error);
      alert('Error al enviar el enlace: ' + error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
          <div className="flex">
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Error de autenticación. Por favor, intenta de nuevo.
              </p>
            </div>
          </div>
        </div>
      )}
      <AuthForm onSignIn={handleSignIn} loading={loading} />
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
