"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { listarUsuarios, type RandomUser } from "@/services/users.service";

export function UsersList() {
  const [usuarios, setUsuarios] = useState<RandomUser[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    listarUsuarios(12, controller.signal)
      .then((dados) => {
        setUsuarios(dados);
        setErro(null);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setErro("Não foi possível carregar os usuários.");
      })
      .finally(() => setCarregando(false));

    return () => controller.abort();
  }, [tentativa]);

  function recarregar() {
    setCarregando(true);
    setErro(null);
    setTentativa((t) => t + 1);
  }

  if (carregando) {
    return (
      <div className="flex items-center justify-center py-20">
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (erro) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        <p>{erro}</p>
        <Button variant="outline" size="sm" onClick={recarregar}>
          Tentar novamente
        </Button>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-zinc-800">
          Usuários ({usuarios.length})
        </h2>
        <Button variant="outline" size="sm" onClick={recarregar}>
          Atualizar lista
        </Button>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {usuarios.map((u) => (
          <li key={u.id}>
            <Card className="flex items-center gap-3 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={u.foto}
                alt={u.nome}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate font-semibold text-zinc-900">
                  {u.nome}
                </p>
                <p className="truncate text-sm text-zinc-600">{u.email}</p>
                <p className="text-xs text-zinc-500">
                  {u.cidade} - {u.pais}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
