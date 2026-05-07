import { Header } from "@/components/ui/Header";
import { UsersList } from "@/components/ui/UsersList";

export default function UsuariosPage() {
  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold text-zinc-900">Usuários</h1>
        <p className="mt-1 mb-8 text-sm text-zinc-600">
          Lista carregada em tempo real da API pública randomuser.me
        </p>

        <UsersList />
      </main>
    </>
  );
}
