"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { registerSchema, type RegisterFormData } from "@/lib/schemas";

export function RegisterForm() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      nome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
      aceiteTermos: false,
    },
    mode: "onTouched",
  });

  async function onSubmit(values: RegisterFormData) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    console.log("Cadastro enviado:", values);
    setSucesso(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <Input
        label="Nome completo"
        autoComplete="name"
        placeholder="Como devemos te chamar"
        error={errors.nome?.message}
        {...register("nome")}
      />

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
        autoComplete="new-password"
        placeholder="Mínimo 8 caracteres"
        helper={
          errors.senha
            ? undefined
            : "Use no mínimo 8 caracteres, com 1 maiúscula e 1 número"
        }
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

      <Input
        label="Confirmar senha"
        type={mostrarSenha ? "text" : "password"}
        autoComplete="new-password"
        placeholder="Repita a senha"
        error={errors.confirmarSenha?.message}
        {...register("confirmarSenha")}
      />

      <label className="flex items-start gap-2 text-sm text-zinc-700">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
          {...register("aceiteTermos")}
        />
        <span>Li e aceito os termos de uso e a política de privacidade</span>
      </label>
      {errors.aceiteTermos && (
        <p className="-mt-2 text-xs text-red-600">{errors.aceiteTermos.message}</p>
      )}

      <Button type="submit" size="lg" isLoading={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Criar conta"}
      </Button>

      {sucesso && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Cadastro concluído. Bem-vindo!
        </div>
      )}
    </form>
  );
}
