import Link from "next/link";
import { Button } from "./ui/button";
import { createClient } from "../lib/supabase/server";
import { LogoutButton } from "./LogoutButton";

export async function AuthButton() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  return user ? (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <span>¡Hola, {user.email}!</span>
      <LogoutButton />
    </div>
  ) : (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Link href="/auth/login">
        <Button variant="outline" size="sm">Iniciar Sesión</Button>
      </Link>
      <Link href="/auth/sign-up">
        <Button size="sm">Registrarse</Button>
      </Link>
    </div>
  );
}