import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Importante: No pongas este cliente en una variable global.
 * Siempre crea un nuevo cliente dentro de cada función al usarlo.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // El método `setAll` fue llamado desde un Server Component.
            // Esto puede ignorarse si tienes middleware refrescando
            // las sesiones de usuario.
          }
        },
      },
    },
  );
}