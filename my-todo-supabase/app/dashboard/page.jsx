// 🖥️ DASHBOARD PRINCIPAL - GESTIÓN DE TAREAS
// Componente cliente simple para manejo de tareas personales
'use client'  // ✅ Directiva Next.js: ejecuta en el cliente (React hooks)

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  // 📊 ESTADO DEL COMPONENTE
  const [tasks, setTasks] = useState([])      // 📋 Lista de tareas del usuario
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
      }
    })
  }, [router])  // 🔄 Re-ejecutar si cambia el router

  // 📋 FUNCIÓN PARA CARGAR TAREAS DEL USUARIO
  // Obtiene todas las tareas del usuario autenticado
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



  // 🗑️ FUNCIÓN PARA ELIMINAR TAREA
  async function deleteTask(taskId) {
    // ⚠️ CONFIRMACIÓN OBLIGATORIA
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
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      {/* 🎯 HEADER */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px'
      }}>
        <h1 style={{ margin: 0, color: '#333' }}>📋 Mis Tareas</h1>
        <button 
          onClick={logout}
          style={{
            padding: '10px 20px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Cerrar sesión
        </button>
      </div>

      {/* ➕ FORMULARIO DE NUEVA TAREA */}
      <div style={{ 
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: '10px'
      }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            placeholder="¿Qué necesitas hacer?" 
            value={title} 
            onChange={e => setTitle(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && addTask()}
            style={{
              flex: 1,
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
          />
          <button 
            onClick={addTask}
            style={{
              padding: '12px 24px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            ➕ Agregar
          </button>
        </div>
      </div>

      {/* 📋 LISTA DE TAREAS */}
      <div>
        {tasks.map(task => (
          <div key={task.id} style={{ 
            border: '1px solid #ddd', 
            borderRadius: '10px', 
            padding: '20px', 
            marginBottom: '15px',
            backgroundColor: task.completed ? '#f0f8f0' : '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  margin: '0 0 10px 0', 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#666' : '#333',
                  fontSize: '18px'
                }}>
                  {task.completed ? '✅' : '⏳'} {task.title}
                </h3>
                <p style={{ 
                  margin: '5px 0', 
                  fontSize: '14px', 
                  color: '#666' 
                }}>
                  <strong>Estado:</strong> {task.completed ? 'Completada' : 'Pendiente'}
                </p>
                <p style={{ 
                  margin: '5px 0', 
                  fontSize: '12px', 
                  color: '#999' 
                }}>
                  Creada: {new Date(task.createdAt).toLocaleDateString('es-ES')}
                </p>
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => toggleComplete(task.id, task.completed)}
                  style={{ 
                    padding: '8px 16px', 
                    fontSize: '14px',
                    backgroundColor: task.completed ? '#ffc107' : '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  {task.completed ? '↩️ Pendiente' : '✅ Completar'}
                </button>
                
                <button 
                  onClick={() => deleteTask(task.id)}
                  style={{ 
                    padding: '8px 16px', 
                    fontSize: '14px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* 📝 MENSAJE CUANDO NO HAY TAREAS */}
        {tasks.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 20px', 
            color: '#666',
            backgroundColor: '#f8f9fa',
            borderRadius: '10px',
            border: '2px dashed #ddd'
          }}>
            <h3 style={{ marginBottom: '10px', fontSize: '24px' }}>📝 No tienes tareas</h3>
            <p style={{ fontSize: '16px', margin: 0 }}>
              ¡Perfecto! Crea tu primera tarea usando el formulario de arriba
            </p>
          </div>
        )}
      </div>
    </div>
  )
}