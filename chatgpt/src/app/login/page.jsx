'use client'
import { useState } from 'react'
import { supabaseClient } from '@/lib/supabase.client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState(null)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      // Opcional: redirectTo: `${location.origin}/todos`
    })
    if (error) setMessage(error.message)
    else setMessage('📧 Magic link enviado. Revisa tu correo.')
    setSending(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow">
        <h2 className="text-xl mb-4">Iniciar sesión (Magic Link)</h2>
        <input
          type="email"
          required
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="border p-2 mb-3 w-72"
          placeholder="tu@email.com"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={sending}>
          {sending ? 'Enviando...' : 'Enviar Magic Link'}
        </button>
        {message && <p className="mt-3 text-sm text-gray-600">{message}</p>}
      </form>
    </div>
  )
}
