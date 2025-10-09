'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, Trash2, UserPlus, Users } from 'lucide-react';

export default function TaskBoard({ tasks, onToggle, onDelete, onAddUser, onRemoveUser }) {
  const [showUserModal, setShowUserModal] = useState(null);
  const [userEmail, setUserEmail] = useState('');

  const handleAddUser = (taskId) => {
    if (userEmail.trim()) {
      onAddUser(taskId, userEmail);
      setUserEmail('');
      setShowUserModal(null);
    }
  };

  return (
    <>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">No tienes tareas aún</p>
            <p className="text-gray-400 text-sm mt-2">Crea tu primera tarea arriba</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition"
            >
              <div className="flex items-start gap-4">
                <button
                  onClick={() => onToggle(task.id, task.completed)}
                  className="mt-1 flex-shrink-0 hover:scale-110 transition-transform"
                  aria-label={task.completed ? 'Marcar como incompleta' : 'Marcar como completada'}
                >
                  {task.completed ? (
                    <CheckCircle2 className="text-green-500" size={24} />
                  ) : (
                    <Circle className="text-gray-400 hover:text-gray-600" size={24} />
                  )}
                </button>
                
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-lg break-words ${
                      task.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-800 font-medium'
                    }`}
                  >
                    {task.title}
                  </p>
                  
                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <div className="flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                      <Users size={16} />
                      <span className="font-medium">{task.users?.length || 0}</span>
                    </div>
                    
                    {task.users?.map((taskUser) => (
                      <div
                        key={taskUser.id}
                        className="flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        <span className="max-w-[150px] truncate">
                          {taskUser.user.email}
                        </span>
                        {task.users.length > 1 && (
                          <button
                            onClick={() => onRemoveUser(task.id, taskUser.user.id)}
                            className="hover:text-red-600 ml-1 hover:scale-125 transition-all font-bold"
                            aria-label={`Remover ${taskUser.user.email}`}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    
                    <button
                      onClick={() => setShowUserModal(task.id)}
                      className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm transition font-medium"
                    >
                      <UserPlus size={14} />
                      Agregar
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => onDelete(task.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition hover:scale-110"
                  aria-label="Eliminar tarea"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showUserModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn"
          onClick={() => setShowUserModal(null)}
        >
          <div 
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl transform transition-all animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Agregar Usuario a la Tarea
            </h3>
            <div className="space-y-4">
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddUser(showUserModal)}
                placeholder="email@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowUserModal(null);
                    setUserEmail('');
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleAddUser(showUserModal)}
                  disabled={!userEmail.trim()}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Agregar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.2s ease-out;
        }
      `}</style>
    </>
  );
}