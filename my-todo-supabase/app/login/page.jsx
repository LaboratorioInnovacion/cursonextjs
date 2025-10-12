'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin() {
    if (!email || !password) {
      alert('Por favor completa todos los campos')
      return
    }

    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        alert('Error al iniciar sesión: ' + error.message)
        return
      }
      
      // Sincronizar usuario con nuestra base de datos Prisma
      const token = data.session?.access_token
      if (token) {
        await fetch('/api/auth/sync', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      router.push('/dashboard')
    } catch (error) {
      alert('Error de conexión: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSignup() {
    if (!email || !password) {
      alert('Por favor completa todos los campos')
      return
    }

    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres')
      return
    }

    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) {
        alert('Error al registrarse: ' + error.message)
        return
      }
      alert('¡Registro exitoso! Revisa tu correo para confirmar la cuenta')
    } catch (error) {
      alert('Error de conexión: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f5f5f5'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ 
            margin: '0 0 10px 0', 
            color: '#333',
            fontSize: '28px' 
          }}>
            � Mi Lista de Tareas
          </h1>
          <p style={{ 
            margin: 0, 
            color: '#666',
            fontSize: '16px' 
          }}>
            Organiza tus tareas de forma simple
          </p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '5px', 
            color: '#333',
            fontWeight: 'bold' 
          }}>
            Email
          </label>
          <input 
            type="email"
            placeholder="tu@email.com" 
            value={email} 
            onChange={e => setEmail(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleLogin()}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '5px', 
            color: '#333',
            fontWeight: 'bold' 
          }}>
            Contraseña
          </label>
          <input 
            type="password"
            placeholder="Mínimo 6 caracteres" 
            value={password} 
            onChange={e => setPassword(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleLogin()}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handleLogin}
            disabled={loading}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: loading ? '#ccc' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? '⏳ Cargando...' : '🔑 Iniciar Sesión'}
          </button>
          
          <button 
            onClick={handleSignup}
            disabled={loading}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: loading ? '#ccc' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? '⏳ Cargando...' : '✨ Registrarse'}
          </button>
        </div>

        <div style={{ 
          marginTop: '20px', 
          textAlign: 'center',
          fontSize: '14px',
          color: '#666'
        }}>
          <p>¿Primera vez? Regístrate y confirma tu email</p>
        </div>
      </div>
    </div>
  )
}