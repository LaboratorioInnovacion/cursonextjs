import { getTodos, addTodo } from "@/app/actions/todos";
import TodoItem from "./TodoItem";
import { prisma } from "@/lib/prisma";

export default async function TodosPage() {
  const todos = await getTodos();
  const users = await prisma.user.findMany({ orderBy: { name: "asc" } });

  return (
    <main className="max-w-2xl mx-auto mt-10 space-y-6">
      <h1 className="text-3xl font-bold">📝 Tareas colaborativas</h1>

      <form action={addTodo} className="space-y-4 border p-4 rounded bg-white shadow">
        <div>
          <label className="block mb-1 font-semibold">Título</label>
          <input
            type="text"
            name="title"
            className="border rounded w-full p-2"
            placeholder="Nueva tarea..."
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Asignar usuarios</label>
          <div className="grid grid-cols-2 gap-2">
            {users.map((u) => (
              <label key={u.id} className="flex items-center gap-2">
                <input type="checkbox" name="userIds" value={u.id} />
                {u.name}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Agregar tarea
        </button>
      </form>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
        {todos.length === 0 && (
          <p className="text-gray-500 text-center">No hay tareas todavía.</p>
        )}
      </ul>
    </main>
  );
}

// import { getTodos, addTodo } from "@/app/actions/todos";
// import TodoItem from "./TodoItem";

// export default async function TodosPage() {
//   const todos = await getTodos();

//   return (
//     <main className="max-w-md mx-auto mt-10">
//       <h1 className="text-2xl font-bold mb-4">📝 Mis tareas</h1>

//       <form action={addTodo} className="flex gap-2 mb-4">
//         <input
//           type="text"
//           name="title"
//           placeholder="Nueva tarea..."
//           className="border rounded p-2 flex-1"
//           required
//         />
//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Agregar
//         </button>
//       </form>

//       <ul className="space-y-2">
//         {todos.map((todo) => (
//           <TodoItem key={todo.id} todo={todo} />
//         ))}
//         {todos.length === 0 && (
//           <p className="text-gray-500 text-center">No hay tareas todavía.</p>
//         )}
//       </ul>
//     </main>
//   );
// }

// // import { createServerSupabase } from '@/lib/supabase.server'
// // import prisma from '@/lib/prisma'
// // import { revalidatePath } from 'next/cache'

// // /** Server Action: add task */
// // export async function addTask(formData) {
// //   'use server'
// //   const supabase = createServerSupabase()
// //   const { data } = await supabase.auth.getUser()
// //   const user = data?.user
// //   if (!user) throw new Error('No autenticado')

// //   const title = (formData.get('title') || '').toString().trim()
// //   if (!title) return

// //   let dbUser = await prisma.user.findUnique({ where: { email: user.email } })
// //   if (!dbUser) dbUser = await prisma.user.create({ data: { email: user.email } })

// //   await prisma.task.create({ data: { title, ownerId: dbUser.id } })
// //   revalidatePath('/todos')
// // }

// // /** Server Action: toggle completed */
// // export async function toggleTask(taskId) {
// //   'use server'
// //   const t = await prisma.task.findUnique({ where: { id: taskId } })
// //   if (!t) return
// //   await prisma.task.update({ where: { id: taskId }, data: { completed: !t.completed } })
// //   revalidatePath('/todos')
// // }

// // /** Server Action: reassign task */
// // export async function reassignTask(formData) {
// //   'use server'
// //   const taskId = formData.get('taskId')?.toString()
// //   const newUserId = formData.get('assignedToId')?.toString() || null
// //   if (!taskId) return
// //   await prisma.task.update({
// //     where: { id: taskId },
// //     data: { assignedToId: newUserId }
// //   })
// //   revalidatePath('/todos')
// // }

// // /** Server Action: delete task */
// // export async function deleteTask(taskId) {
// //   'use server'
// //   await prisma.task.delete({ where: { id: taskId } })
// //   revalidatePath('/todos')
// // }

// // /** Server Action: sign out (server) */
// // export async function signOutServerAction() {
// //   'use server'
// //   const supabase = createServerSupabase()
// //   await supabase.auth.signOut()
// //   revalidatePath('/todos')
// // }

// // /** Page - Server Component */
// // export default async function TodosPage() {
// //   const supabase = createServerSupabase()
// //   const { data } = await supabase.auth.getUser()
// //   const user = data?.user

// //   if (!user) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <div>
// //           <p className="mb-4">No estás autenticado</p>
// //           <a className="text-blue-600 underline" href="/login">Ir a login</a>
// //         </div>
// //       </div>
// //     )
// //   }

// //   // create db user if missing
// //   let dbUser = await prisma.user.findUnique({ where: { email: user.email } })
// //   if (!dbUser) dbUser = await prisma.user.create({ data: { email: user.email } })

// //   // traer tareas del usuario (owner)
// //   const tasks = await prisma.task.findMany({
// //     where: { ownerId: dbUser.id },
// //     include: { assignedTo: true, owner: true },
// //     orderBy: { createdAt: 'desc' }
// //   })

// //   const users = await prisma.user.findMany({ orderBy: { email: 'asc' } })

// //   return (
// //     <main className="max-w-2xl mx-auto py-10">
// //       <h1 className="text-2xl font-bold mb-6">To-Do — {user.email}</h1>

// //       <form action={addTask} className="flex gap-2 mb-4">
// //         <input name="title" required placeholder="Nueva tarea..." className="flex-1 border p-2 rounded" />
// //         <button className="bg-green-600 text-white px-4 rounded">Agregar</button>
// //       </form>

// //       <ul className="space-y-3">
// //         {tasks.map((t) => (
// //           <li key={t.id} className="p-3 border rounded flex items-center justify-between gap-3">
// //             <div className="flex items-center gap-3">
// //               <form action={() => toggleTask(t.id)}>
// //                 <button className="text-xl">{t.completed ? '✅' : '⬜️'}</button>
// //               </form>

// //               <div>
// //                 <div className={t.completed ? 'line-through text-gray-500' : ''}>{t.title}</div>
// //                 <div className="text-xs text-gray-500">creada por {t.owner.email}</div>
// //               </div>
// //             </div>

// //             <div className="flex items-center gap-2">
// //               <form action={reassignTask}>
// //                 <input type="hidden" name="taskId" value={t.id} />
// //                 <select name="assignedToId" defaultValue={t.assignedToId ?? ''} className="border p-1 text-sm" onChange={(e)=> e.target.form.requestSubmit()}>
// //                   <option value="">-- sin asignar --</option>
// //                   {users.map(u => (
// //                     <option key={u.id} value={u.id}>{u.email}</option>
// //                   ))}
// //                 </select>
// //               </form>

// //               <form action={() => deleteTask(t.id)}>
// //                 <button className="text-red-500">🗑</button>
// //               </form>
// //             </div>
// //           </li>
// //         ))}
// //       </ul>

// //       <form action={signOutServerAction}>
// //         <button className="mt-6 bg-gray-300 px-3 py-1 rounded">Cerrar sesión</button>
// //       </form>
// //     </main>
// //   )
// // }
