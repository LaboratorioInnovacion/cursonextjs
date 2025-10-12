// 🖥️ DASHBOARD PRINCIPAL - GESTIÓN DE TAREAS
// Componente cliente que maneja la interfaz principal del sistema
'use client'  // ✅ Directiva Next.js: ejecuta en el cliente (React hooks)

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  // 📊 ESTADO DEL COMPONENTE
  const [tasks, setTasks] = useState([])      // 📋 Lista de tareas del usuario
  const [users, setUsers] = useState([])      // 👥 Lista de usuarios disponibles
  const [title, setTitle] = useState('')     // 📝 Input para nueva tarea
  const [token, setToken] = useState('')     // 🔐 Token de autenticación JWT
  const router = useRouter()                  // 🧭 Hook de navegación de Next.js

  // 🚀 EFECTO DE INICIALIZACIÓN
  // Se ejecuta una vez al montar el componente
  useEffect(() => {
    // 🔍 VERIFICAR SESIÓN ACTIVA
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        // ❌ Sin sesión: redirigir al login
        router.push('/login')
      } else {
        // ✅ Con sesión: inicializar dashboard
        const t = data.session.access_token    // 🎫 Extraer token JWT
        setToken(t)                            // 💾 Guardar token en estado

        // 🔄 SINCRONIZACIÓN AUTOMÁTICA DE USUARIO
        // Asegura que el usuario de Supabase existe en BD Prisma
        fetch('/api/auth/sync', { 
          method: 'POST', 
          headers: { Authorization: `Bearer ${t}` }
        })

        // 📊 CARGA INICIAL DE DATOS
        loadTasks(t)    // 📋 Cargar tareas del usuario
        loadUsers()     // 👥 Cargar lista de usuarios para colaboradores
      }
    })
  }, [router])  // 🔄 Re-ejecutar si cambia el router

  // 📋 FUNCIÓN PARA CARGAR TAREAS DEL USUARIO
  // Obtiene tareas donde el usuario es propietario o colaborador
  async function loadTasks(t) {
    try {
      const res = await fetch('/api/tasks', {
        headers: { 
          Authorization: `Bearer ${t}`          // 🔐 Token para autenticación
        }
      })
      
      if (res.ok) {
        const tasksData = await res.json()
        setTasks(tasksData)                     // 📊 Actualizar estado con tareas
      } else {
        console.error('Error cargando tareas:', res.status)
        setTasks([])                            // 🔄 Lista vacía en caso de error
      }
    } catch (error) {
      console.error('Error de red cargando tareas:', error)
      setTasks([])
    }
  }

  // 👥 FUNCIÓN PARA CARGAR LISTA DE USUARIOS
  // Obtiene todos los usuarios para selector de colaboradores
  async function loadUsers() {
    try {
      const res = await fetch('/api/users')    // 🌐 Endpoint público (sin auth)
      
      if (res.ok) {
        const usersData = await res.json()
        setUsers(usersData)                     // 👥 Actualizar lista de usuarios
      } else {
        console.error('Error cargando usuarios:', res.status)
        setUsers([])
      }
    } catch (error) {
      console.error('Error de red cargando usuarios:', error)
      setUsers([])
    }
  }

  // ➕ FUNCIÓN PARA CREAR NUEVA TAREA
  // Valida input y crea tarea con usuario como propietario
  async function addTask() {
    // ✅ VALIDACIÓN BÁSICA
    if (!title || title.trim().length === 0) {
      alert('Por favor ingresa un título para la tarea')
      return
    }

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',   // 📝 Tipo de contenido JSON
          Authorization: `Bearer ${token}`      // 🔐 Token de autenticación
        },
        body: JSON.stringify({ 
          title: title.trim()                   // 📋 Título sin espacios extra
        })
      })

      if (res.ok) {
        setTitle('')                            // 🧹 Limpiar input
        loadTasks(token)                        // 🔄 Recargar lista de tareas
      } else {
        const error = await res.json()
        alert(error.error || 'Error creando tarea')
      }
    } catch (error) {
      console.error('Error creando tarea:', error)
      alert('Error de conexión al crear tarea')
    }
  }

  // 👥 FUNCIÓN PARA AGREGAR COLABORADOR A TAREA
  // Solo el propietario puede agregar colaboradores
  async function addUserToTask(taskId, userId) {
    // ✅ VALIDACIÓN BÁSICA
    if (!userId) return

    try {
      const res = await fetch(`/api/tasks/${taskId}/addUser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`      // 🔐 Token para verificar permisos
        },
        body: JSON.stringify({ userId })        // 👤 ID del usuario a agregar
      })

      if (res.ok) {
        loadTasks(token)                        // 🔄 Recargar tareas
      } else {
        const error = await res.json()
        alert(error.error || 'Error agregando colaborador')
      }
    } catch (error) {
      console.error('Error agregando colaborador:', error)
      alert('Error de conexión al agregar colaborador')
    }
  }

  // 🗑️ FUNCIÓN PARA ELIMINAR TAREA
  // Solo el propietario puede eliminar tareas
  async function deleteTask(taskId) {
    // ⚠️ CONFIRMACIÓN OBLIGATORIA
    // Previene eliminaciones accidentales
    if (!confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      return  // ❌ Usuario canceló la acción
    }
    
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`      // 🔐 Token para verificar permisos
        }
      })

      if (res.ok) {
        loadTasks(token)                        // ✅ Recargar lista tras eliminación exitosa
      } else {
        const error = await res.json()
        alert(error.error || 'Error al eliminar la tarea')  // 📢 Mostrar error específico
      }
    } catch (error) {
      console.error('Error al eliminar tarea:', error)
      alert('Error de conexión al eliminar la tarea')
    }
  }

  // ✅ FUNCIÓN PARA CAMBIAR ESTADO DE COMPLETADO
  // Propietarios y colaboradores pueden cambiar el estado
  async function toggleComplete(taskId, completed) {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ 
          completed: !completed                 // 🔄 Invierte el estado actual
        })
      })

      if (res.ok) {
        loadTasks(token)                        // 🔄 Recargar para mostrar cambios
      } else {
        const error = await res.json()
        alert(error.error || 'Error actualizando tarea')
      }
    } catch (error) {
      console.error('Error al actualizar tarea:', error)
      alert('Error de conexión al actualizar tarea')
    }
  }

  // 🚪 FUNCIÓN PARA CERRAR SESIÓN
  // Limpia la sesión y redirige al login
  async function logout() {
    try {
      await supabase.auth.signOut()             // 🔓 Cerrar sesión en Supabase
      router.push('/login')                     // 🧭 Redirigir al login
    } catch (error) {
      console.error('Error cerrando sesión:', error)
      // 🔄 Forzar redirección incluso si hay error
      router.push('/login')
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>📋 Mis tareas</h2>
        <button onClick={logout}>Cerrar sesión</button>
      </div>

      <div style={{ marginTop: 10 }}>
        <input placeholder="Nueva tarea" value={title} onChange={e => setTitle(e.target.value)} />
        <button onClick={addTask} style={{ marginLeft: 8 }}>Agregar</button>
      </div>

      <div style={{ marginTop: 20 }}>
        {tasks.map(t => (
          <div key={t.id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '15px', 
            marginBottom: '15px',
            backgroundColor: t.completed ? '#f0f8f0' : '#fff'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  margin: '0 0 8px 0', 
                  textDecoration: t.completed ? 'line-through' : 'none',
                  color: t.completed ? '#666' : '#000'
                }}>
                  {t.completed ? '✅' : '⏳'} {t.title}
                </h3>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
                  <strong>Propietario:</strong> {t.owner?.email}
                </p>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
                  <strong>Colaboradores:</strong> {t.users.map(u => u.email).join(', ') || 'Ninguno'}
                </p>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#666' }}>
                  <strong>Estado:</strong> {t.completed ? 'Completada' : 'Pendiente'}
                </p>
              </div>
              
              <div style={{ display: 'flex', gap: '8px', flexDirection: 'column', minWidth: '120px' }}>
                <button 
                  onClick={() => toggleComplete(t.id, t.completed)}
                  style={{ 
                    padding: '4px 8px', 
                    fontSize: '12px',
                    backgroundColor: t.completed ? '#ffc107' : '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {t.completed ? 'Marcar pendiente' : 'Marcar completada'}
                </button>
                
                <button 
                  onClick={() => deleteTask(t.id)}
                  style={{ 
                    padding: '4px 8px', 
                    fontSize: '12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                  title="Solo el propietario puede eliminar"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
            
            <div style={{ marginTop: '12px' }}>
              <select 
                onChange={e => addUserToTask(t.id, e.target.value)} 
                defaultValue=""
                style={{ width: '100%', padding: '4px' }}
              >
                <option value="">➕ Agregar colaborador (solo propietario)</option>
                {users.filter(u => !t.users.some(tu => tu.id === u.id) && u.id !== t.owner?.id).map(u => 
                  <option key={u.id} value={u.id}>{u.email}</option>
                )}
              </select>
            </div>
          </div>
        ))}
        
        {tasks.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#666',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <h3>📝 No tienes tareas</h3>
            <p>Crea tu primera tarea usando el formulario de arriba</p>
          </div>
        )}
      </div>
    </div>
  )
}