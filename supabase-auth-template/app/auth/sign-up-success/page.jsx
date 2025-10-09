import Link from "next/link";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">¡Cuenta creada exitosamente!</CardTitle>
            <CardDescription>
              Hemos enviado un email de confirmación a tu dirección de correo.
              Por favor, revisa tu bandeja de entrada y haz clic en el enlace 
              de confirmación para activar tu cuenta.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="bg-green-50 border border-green-200 rounded-md p-4">
                <p className="text-sm text-green-800">
                  ✅ Email enviado correctamente. Revisa tu bandeja de entrada 
                  (y la carpeta de spam si no lo encuentras).
                </p>
              </div>
              <Button asChild className="w-full">
                <Link href="/auth/login">
                  Ir al Login
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}