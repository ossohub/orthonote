"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import { createClient } from "@/lib/supabase/client";
import { marcarInicioSessao } from "@/lib/sessao";

const schema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

type FormData = z.infer<typeof schema>;

function getSafeRedirectPath(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/feed";
  }

  try {
    const baseOrigin = "https://ossohub.invalid";
    const target = new URL(value, baseOrigin);
    if (target.origin !== baseOrigin) return "/feed";
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/feed";
  }
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = getSafeRedirectPath(searchParams.get("redirect"));
  const [showPass, setShowPass] = useState(false);
  const [lembrar, setLembrar] = useState(false);
  const expirou = searchParams.get("expirou") === "1";
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    marcarInicioSessao(lembrar);
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      if (error.code === "email_not_confirmed") {
        toast.error("Confirme seu email antes de entrar. Verifique sua caixa de entrada (e spam).");
      } else if (error.code === "invalid_credentials") {
        toast.error("Email ou senha incorretos");
      } else {
        toast.error(error.message || "Erro ao entrar. Tente novamente.");
      }
      return;
    }

    // Sincroniza dados profissionais guardados nos metadados durante o cadastro.
    // user_metadata nunca é usado para permissões, verificação ou papéis administrativos.
    const metadata = authData.user?.user_metadata ?? {};
    const profilePatch: {
      crm?: string;
      rqe?: string;
      specialties?: string[];
      city_state?: string;
      bio?: string;
    } = {};

    if (typeof metadata.crm === "string") profilePatch.crm = metadata.crm.trim();
    if (typeof metadata.rqe === "string") profilePatch.rqe = metadata.rqe.trim();
    if (Array.isArray(metadata.specialties)) {
      profilePatch.specialties = metadata.specialties.filter(
        (value): value is string => typeof value === "string"
      );
    }
    if (typeof metadata.city_state === "string") {
      profilePatch.city_state = metadata.city_state.trim();
    }
    if (typeof metadata.bio === "string") profilePatch.bio = metadata.bio.trim();

    if (authData.user && Object.keys(profilePatch).length > 0) {
      const { error: profileError } = await supabase
        .from("profiles")
        .update(profilePatch)
        .eq("id", authData.user.id);

      if (profileError) {
        console.error("Erro ao sincronizar perfil após login:", profileError);
        toast.error("Login realizado, mas não foi possível sincronizar todos os dados do perfil.");
      }
    }

    toast.success("Bem-vindo de volta!");
    router.push(redirect);
    router.refresh();
  }

  return (
    <div className="min-h-screen ossohub-canvas flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center">
            <div className="flex items-center rounded-xl bg-ossohub-navy px-3 py-2">
              <img src="/logo.webp" alt="OssoHub" className="ossohub-logo h-8 w-auto" />
            </div>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-ossohub-navy">Entrar na plataforma</h1>
          <p className="mt-1 text-sm text-ossohub-slate">
            Acesse sua conta de ortopedista verificado
          </p>
        </div>

        {/* Form card */}
        <div className="ossohub-card p-8">
          {expirou && (
            <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
              Sua sessão expirou por segurança. Entre novamente.
            </p>
          )}
          <GoogleAuthButton redirectTo={redirect} lembrar={lembrar} />

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium text-slate-400">ou entre com email</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-ossohub-navy mb-1.5">
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                placeholder="seu@email.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Senha */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-ossohub-navy">
                  Senha
                </label>
                <Link href="/forgot-password" className="text-xs font-medium text-ossohub-green hover:underline">
                  Esqueci minha senha
                </Link>
              </div>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-11 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-sm text-ossohub-navy">
              <input type="checkbox" checked={lembrar} onChange={(e) => setLembrar(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-ossohub-green" />
              <span>
                Manter conectado neste aparelho
                <span className="block text-xs text-ossohub-slate">Não marque em computador compartilhado. Sem marcar, sai ao fechar o navegador ou após 2 h sem uso.</span>
              </span>
            </label>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Entrar"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-ossohub-slate">
          Ainda não tem conta?{" "}
          <Link href="/signup" className="font-semibold text-ossohub-green hover:underline">
            Criar conta gratuita
          </Link>
        </p>
      </div>
    </div>
  );
}
