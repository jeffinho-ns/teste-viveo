import { z } from "zod";

const senhaForte = z
  .string()
  .min(8, "A senha precisa ter no mínimo 8 caracteres")
  .regex(/[A-Z]/, "Inclua ao menos uma letra maiúscula")
  .regex(/[0-9]/, "Inclua ao menos um número");

export const loginSchema = z.object({
  email: z.string().min(1, "Informe o e-mail").email("E-mail inválido"),
  senha: z.string().min(1, "Informe a senha"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    nome: z
      .string()
      .min(3, "Nome muito curto")
      .max(80, "Nome muito longo"),
    email: z.string().min(1, "Informe o e-mail").email("E-mail inválido"),
    senha: senhaForte,
    confirmarSenha: z.string().min(1, "Confirme a senha"),
    aceiteTermos: z.boolean().refine((v) => v === true, {
      message: "É necessário aceitar os termos",
    }),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: "As senhas não conferem",
    path: ["confirmarSenha"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
