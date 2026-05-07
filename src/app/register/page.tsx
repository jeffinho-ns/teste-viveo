import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { RegisterForm } from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md p-6 sm:p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-zinc-900">Criar conta</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Preencha os dados para começar
          </p>
        </header>

        <RegisterForm />

        <p className="mt-6 text-center text-sm text-zinc-600">
          Já tem uma conta?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Entrar
          </Link>
        </p>
      </Card>
    </main>
  );
}
