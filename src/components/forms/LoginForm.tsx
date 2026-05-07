"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginSchema, type LoginFormData } from "@/lib/schemas";

export function LoginForm() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", senha: "" },
    mode: "onTouched",
  });

  async function onSubmit(values: LoginFormData) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    console.log("Login enviado:", values);
    setSucesso(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <Input
        label="E-mail"
        type="email"
        autoComplete="email"
        placeholder="voce@exemplo.com"
        error={errors.email?.message}
        {...register("email")}
      />

      <Input
        label="Senha"
        type={mostrarSenha ? "text" : "password"}
        autoComplete="current-password"
        placeholder="••••••••"
        error={errors.senha?.message}
        endAdornment={
          <button
            type="button"
            onClick={() => setMostrarSenha((v) => !v)}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            {mostrarSenha ? "Ocultar" : "Mostrar"}
          </button>
        }
        {...register("senha")}
      />

      <Button type="submit" size="lg" isLoading={isSubmitting}>
        {isSubmitting ? "Entrando..." : "Entrar"}
      </Button>

      {sucesso && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Login realizado com sucesso.
        </div>
      )}
    </form>
  );
}
