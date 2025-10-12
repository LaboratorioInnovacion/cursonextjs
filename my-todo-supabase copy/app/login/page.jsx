'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  async function handleLogin() {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return alert(error.message)
    // Sync user to our Prisma DB
    const token = data.session?.access_token
    if (token) {
      await fetch('/api/auth/sync', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      })
    }
    router.push('/dashboard')
  }

  async function handleSignup() {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return alert(error.message)
    alert('Revisa tu correo para confirmar la cuenta')
  }

  return (
    <div>
      <h2>🔐 Login / Registro</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <div style={{ marginTop: 10 }}>
        <button onClick={handleLogin}>Iniciar Sesión</button>
        <button onClick={handleSignup} style={{ marginLeft: 8 }}>Registrarse</button>
      </div>
    </div>
  )
}