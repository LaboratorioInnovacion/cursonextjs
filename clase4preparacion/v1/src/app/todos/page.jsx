import { prisma } from '@/lib/prisma'
import { supabaseServer } from '@/lib/supabaseServerClient'
import { revalidatePath } from 'next/cache'

// 🧠 Server Actions
export async function addTodo(formData) {
  'use server'
  const supabase = supabaseServer()
  const { data } = await supabase.auth.getUser()
  const user = data?.user
  if (!user) return

  const title = formData.get('title')
  await prisma.user.upsert({
    where: { email: user.email },
    update: {},
    create: { email: user.email },
  })
  const dbUser = await prisma.user.findUnique({ where: { email: user.email } })
  await prisma.todo.create({ data: { title, userId: dbUser.id } })
  revalidatePath('/todos')
}

export async function toggleTodo(id, completed) {
  'use server'
  await prisma.todo.update({ where: { id }, data: { completed } })
  revalidatePath('/todos')
}

export async function reassignTodo(id, newUserId) {
  'use server'
  await prisma.todo.update({ where: { id }, data: { userId: newUserId } })
  revalidatePath('/todos')
}

export async function deleteTodo(id) {
  'use server'
  await prisma.todo.delete({ where: { id } })
  revalidatePath('/todos')
}

// 💡 Server Component principal
export default async function TodosPage() {
  const supabase = supabaseServer()
  const { data } = await supabase.auth.getUser()
  const user = data?.user

  if (!user) return <p>🔒 No autenticado. Ir a <a href="/login" className="text-blue-500">/login</a></p>

  const dbUser = await prisma.user.upsert({
    where: { email: user.email },
    update: {},
    create: { email: user.email },
  })

  const todos = await prisma.todo.findMany({ include: { user: true } })
  const users = await prisma.user.findMany()

  return (
    <main className="max-w-lg mx-auto mt-10 bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">📝 Lista de tareas</h1>

      <form action={addTodo} className="flex mb-4 gap-2">
        <input
          type="text"
          name="title"
          placeholder="Nueva tarea..."
          className="flex-1 border p-2 rounded"
          required
        />
        <button className="bg-blue-500 text-white px-4 rounded">Agregar</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="flex justify-between items-center border-b py-2">
            <form action={async () => toggleTodo(todo.id, !todo.completed)}>
              <button className="text-sm">
                {todo.completed ? '✅' : '⬜️'}
              </button>
            </form>

            <span className={todo.completed ? 'line-through text-gray-500' : ''}>
              {todo.title}
            </span>

            <form action={async (formData) => {
              const newUserId = formData.get('userId')
              await reassignTodo(todo.id, newUserId)
            }}>
              <select
                name="userId"
                defaultValue={todo.userId}
                className="border p-1 text-sm rounded"
                onChange={(e) => e.target.form.requestSubmit()}
              >
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.email}
                  </option>
                ))}
              </select>
            </form>

            <form action={async () => deleteTodo(todo.id)}>
              <button className="text-red-500 text-sm">🗑</button>
            </form>
          </li>
        ))}
      </ul>

      <form
        action={async () => {
          'use server'
          const supabase = supabaseServer()
          await supabase.auth.signOut()
        }}
      >
        <button className="mt-6 text-sm text-gray-500 underline">Cerrar sesión</button>
      </form>
    </main>
  )
}
