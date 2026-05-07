import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { LoginForm } from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md p-6 sm:p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-zinc-900">Entrar</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Acesse sua conta para continuar
          </p>
        </header>

        <LoginForm />

        <p className="mt-6 text-center text-sm text-zinc-600">
          Não tem conta?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-600 hover:underline"
          >
            Cadastre-se
          </Link>
        </p>
      </Card>
    </main>
  );
}
