import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // si "next" está en parámetros, usar eso como URL de redirección
  const next = searchParams.get("next") ?? "/protected";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const forwardedHost = request.headers.get("x-forwarded-host"); // original origin antes del proxy
      const isLocalEnv = process.env.NODE_ENV === "development";
      if (isLocalEnv) {
        // podemos estar seguros de que no hay proxy, así que no hay necesidad de verificar
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }

  // retornar al usuario a una página de error con instrucciones
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}