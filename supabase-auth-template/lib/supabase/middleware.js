import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { hasEnvVars } from "../utils";

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // Si las variables de entorno no están configuradas, saltar la verificación del middleware
  if (!hasEnvVars) {
    return supabaseResponse;
  }

  // Con Fluid compute, no pongas este cliente en una variable de entorno global
  // Siempre crea uno nuevo en cada request.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // No ejecutar código entre createServerClient y supabase.auth.getClaims().
  // Un simple error podría hacer muy difícil debuggear problemas con usuarios
  // siendo deslogueados aleatoriamente.

  // IMPORTANTE: Si remueves getClaims() y usas server-side rendering
  // con el cliente de Supabase, tus usuarios podrían ser deslogueados aleatoriamente.
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  // Proteger rutas que requieren autenticación
  if (
    request.nextUrl.pathname !== "/" &&
    !user &&
    !request.nextUrl.pathname.startsWith("/auth")
  ) {
    // No hay usuario, redirigir a la página de login
    const url = request.nextUrl.clone();
    url.pathname = "/auth/login";
    return NextResponse.redirect(url);
  }

  // IMPORTANTE: Debes retornar el objeto supabaseResponse tal como está.
  // Si estás creando un nuevo objeto de respuesta con NextResponse.next() asegúrate de:
  // 1. Pasar el request en él, como: const myNewResponse = NextResponse.next({ request })
  // 2. Copiar las cookies, como: myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Cambiar el objeto myNewResponse para que se ajuste a tus necesidades, pero evita cambiar las cookies!
  // 4. Finalmente: return myNewResponse
  // Si esto no se hace, podrías estar causando que el navegador y servidor se desincronicen 
  // y terminar la sesión del usuario prematuramente!

  return supabaseResponse;
}