"use client";

import { useTransition } from "react";
import { toggleTodo, deleteTodo } from "@/app/actions/todos";

export default function TodoItem({ todo }) {
  const [isPending, startTransition] = useTransition();

  return (
    <li
      className={`flex justify-between items-center border rounded p-3 bg-white shadow-sm ${
        todo.completed ? "opacity-60" : ""
      }`}
    >
      <div>
        <h3
          onClick={() => startTransition(() => toggleTodo(todo.id, todo.completed))}
          className={`font-medium cursor-pointer ${
            todo.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {todo.title}
        </h3>
        <p className="text-sm text-gray-600">
          Asignado a:{" "}
          {todo.assignedTo.map((u) => u.name).join(", ") || "Sin usuarios"}
        </p>
      </div>

      <button
        onClick={() => startTransition(() => deleteTodo(todo.id))}
        className="text-red-500"
      >
        🗑️
      </button>
    </li>
  );
}
