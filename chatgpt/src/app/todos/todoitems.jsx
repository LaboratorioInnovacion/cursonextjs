"use client";

import { useTransition } from "react";
import { toggleTodo, deleteTodo } from "@/app/actions/todos";

export default function TodoItem({ todo }) {
  const [isPending, startTransition] = useTransition();

  return (
    <li
      className={`flex justify-between items-center p-2 border rounded ${
        todo.completed ? "bg-green-100" : ""
      }`}
    >
      <span
        onClick={() =>
          startTransition(() => toggleTodo(todo.id, todo.completed))
        }
        className={`cursor-pointer ${
          todo.completed ? "line-through text-gray-500" : ""
        }`}
      >
        {todo.title}
      </span>

      <button
        onClick={() => startTransition(() => deleteTodo(todo.id))}
        className="text-red-500"
      >
        🗑️
      </button>
    </li>
  );
}
