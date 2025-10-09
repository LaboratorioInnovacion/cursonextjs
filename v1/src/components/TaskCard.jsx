'use client';

import { useState } from 'react';
import { 
  Check, 
  Circle, 
  Trash2, 
  UserPlus, 
  Calendar, 
  AlertCircle,
  Users,
  MoreVertical,
  Edit3,
  X
} from 'lucide-react';

const priorityColors = {
  LOW: 'bg-green-100 text-green-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800', 
  HIGH: 'bg-orange-100 text-orange-800',
  URGENT: 'bg-red-100 text-red-800'
};

const priorityLabels = {
  LOW: 'Baja',
  MEDIUM: 'Media',
  HIGH: 'Alta', 
  URGENT: 'Urgente'
};

export default function TaskCard({ 
  task, 
  onToggleComplete, 
  onDeleteTask, 
  onAddUser, 
  onRemoveUser,
  currentUserId,
  allUsers = []
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [selectedUserEmail, setSelectedUserEmail] = useState('');

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
  const canEdit = task.creatorId === currentUserId;

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!selectedUserEmail.trim()) return;

    try {
      await onAddUser(task.id, selectedUserEmail.trim());
      setSelectedUserEmail('');
      setShowAddUser(false);
    } catch (error) {
      console.error('Error adding user:', error);
    }
  };

  const availableUsers = allUsers.filter(user => 
    !task.assignees.some(assignee => assignee.user.id === user.id)
  );

  return (
    <div className={`bg-white rounded-lg border shadow-sm p-4 transition-all duration-200 hover:shadow-md ${
      task.completed ? 'opacity-75' : ''
    } ${isOverdue ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}>
      
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={() => onToggleComplete(task.id)}
            className="mt-1 text-gray-400 hover:text-blue-500 transition-colors"
          >
            {task.completed ? (
              <Check className="h-5 w-5 text-green-500" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
          
          <div className="flex-1 min-w-0">
            <h3 className={`font-medium text-gray-900 ${
              task.completed ? 'line-through text-gray-500' : ''
            }`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
            )}
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
              <div className="py-1">
                <button
                  onClick={() => {
                    setShowAddUser(true);
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Agregar usuario
                </button>
                {canEdit && (
                  <button
                    onClick={() => {
                      onDeleteTask(task.id);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50 flex items-center"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Eliminar tarea
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
        <div className="flex items-center space-x-4">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            priorityColors[task.priority]
          }`}>
            {priorityLabels[task.priority]}
          </span>
          
          {task.dueDate && (
            <div className={`flex items-center ${isOverdue ? 'text-red-600' : ''}`}>
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(task.dueDate).toLocaleDateString()}
              {isOverdue && <AlertCircle className="h-4 w-4 ml-1" />}
            </div>
          )}
        </div>
        
        <div className="text-xs text-gray-400">
          Creado: {new Date(task.createdAt).toLocaleDateString()}
        </div>
      </div>

      {/* Assignees */}
      {task.assignees.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center mb-2">
            <Users className="h-4 w-4 text-gray-400 mr-1" />
            <span className="text-sm text-gray-600">Asignado a:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {task.assignees.map((assignee) => (
              <div
                key={assignee.id}
                className="flex items-center bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs"
              >
                <span>{assignee.user.email}</span>
                {canEdit && (
                  <button
                    onClick={() => onRemoveUser(task.id, assignee.userId)}
                    className="ml-1 text-blue-500 hover:text-blue-700"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add User Form */}
      {showAddUser && (
        <div className="mt-3 p-3 bg-gray-50 rounded-md">
          <form onSubmit={handleAddUser} className="space-y-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email del usuario
              </label>
              {availableUsers.length > 0 ? (
                <select
                  value={selectedUserEmail}
                  onChange={(e) => setSelectedUserEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Seleccionar usuario...</option>
                  {availableUsers.map((user) => (
                    <option key={user.id} value={user.email}>
                      {user.email}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="email"
                  value={selectedUserEmail}
                  onChange={(e) => setSelectedUserEmail(e.target.value)}
                  placeholder="usuario@email.com"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              )}
            </div>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowAddUser(false)}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Agregar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}