'use client';

import { LogOut, User, CheckSquare, Clock, AlertTriangle } from 'lucide-react';

export default function Header({ user, onSignOut, tasksStats }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">
              📋 Todo App
            </h1>
            {tasksStats && (
              <div className="hidden sm:flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckSquare className="h-4 w-4 mr-1 text-green-500" />
                  <span>{tasksStats.completed} completadas</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1 text-blue-500" />
                  <span>{tasksStats.pending} pendientes</span>
                </div>
                {tasksStats.overdue > 0 && (
                  <div className="flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-1 text-red-500" />
                    <span>{tasksStats.overdue} vencidas</span>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600">
              <User className="h-4 w-4 mr-2" />
              <span>{user?.email}</span>
            </div>
            
            <button
              onClick={onSignOut}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}