'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import AuthForm from '../components/AuthForm';
import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import TaskFilters from '../components/TaskFilters';

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    priority: 'all',
    assignment: 'all',
    sortBy: 'createdAt'
  });

  useEffect(() => {
    checkUser();
    
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchTasks();
        fetchUsers();
      } else {
        setTasks([]);
        setAllUsers([]);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [filters, user]);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (user) {
        await fetchTasks();
        await fetchUsers();
      }
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAuthHeaders = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session?.access_token}`
    };
  };

  const fetchTasks = async () => {
    try {
      const headers = await getAuthHeaders();
      const queryParams = new URLSearchParams(filters);
      const response = await fetch(`/api/tasks?${queryParams}`, { headers });
      
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks || []);
      } else {
        console.error('Failed to fetch tasks');
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch('/api/users', { headers });
      
      if (response.ok) {
        const data = await response.json();
        setAllUsers(data.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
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

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      setTasks([]);
      setAllUsers([]);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers,
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        await fetchTasks(); // Refresh tasks
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Error creating task');
      }
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Error al crear la tarea: ' + error.message);
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      if (!task) return;

      const headers = await getAuthHeaders();
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ completed: !task.completed }),
      });

      if (response.ok) {
        await fetchTasks(); // Refresh tasks
      } else {
        throw new Error('Failed to update task');
      }
    } catch (error) {
      console.error('Error toggling task:', error);
      alert('Error al actualizar la tarea');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      return;
    }

    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE',
        headers,
      });

      if (response.ok) {
        await fetchTasks(); // Refresh tasks
      } else {
        throw new Error('Failed to delete task');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Error al eliminar la tarea');
    }
  };

  const handleAddUser = async (taskId, email) => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`/api/tasks/${taskId}/users`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        await fetchTasks(); // Refresh tasks
        await fetchUsers(); // Refresh users in case a new one was created
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Failed to add user');
      }
    } catch (error) {
      console.error('Error adding user:', error);
      alert('Error al agregar usuario: ' + error.message);
    }
  };

  const handleRemoveUser = async (taskId, userId) => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`/api/tasks/${taskId}/users?userId=${userId}`, {
        method: 'DELETE',
        headers,
      });

      if (response.ok) {
        await fetchTasks(); // Refresh tasks
      } else {
        throw new Error('Failed to remove user');
      }
    } catch (error) {
      console.error('Error removing user:', error);
      alert('Error al remover usuario');
    }
  };

  const getTasksStats = () => {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.filter(task => !task.completed).length;
    const overdue = tasks.filter(task => 
      !task.completed && 
      task.dueDate && 
      new Date(task.dueDate) < new Date()
    ).length;

    return { completed, pending, overdue };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm onSignIn={handleSignIn} loading={loading} />;
  }

  const tasksStats = getTasksStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        onSignOut={handleSignOut} 
        tasksStats={tasksStats}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <TaskForm 
            onCreateTask={handleCreateTask}
            users={allUsers}
          />
          
          <TaskFilters 
            filters={filters}
            onFiltersChange={setFilters}
            tasksCount={tasks.length}
          />
          
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">
                {filters.search || filters.status !== 'all' || filters.priority !== 'all' || filters.assignment !== 'all'
                  ? 'No se encontraron tareas con los filtros seleccionados'
                  : 'No tienes tareas aún. ¡Crea tu primera tarea!'
                }
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onDeleteTask={handleDeleteTask}
                  onAddUser={handleAddUser}
                  onRemoveUser={handleRemoveUser}
                  currentUserId={user.id}
                  allUsers={allUsers}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}