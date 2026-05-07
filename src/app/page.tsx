import Link from "next/link";
import { Header } from "@/components/ui/Header";

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-4xl px-4 py-16">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Teste técnico
        </p>

        <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">
          Aplicação de autenticação com Next.js e Tailwind
        </h1>

        <p className="mt-4 max-w-2xl text-base text-zinc-600 md:text-lg">
          Telas de login e cadastro responsivas, validação com Zod e React Hook
          Form e listagem de usuários consumindo a API pública{" "}
          <span className="font-semibold">randomuser.me</span>.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Acessar conta
          </Link>
          <Link
            href="/register"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
          >
            Criar conta
          </Link>
          <Link
            href="/usuarios"
            className="inline-flex h-12 items-center justify-center rounded-lg px-4 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Ver usuários
          </Link>
        </div>
      </main>
    </>
  );
}
