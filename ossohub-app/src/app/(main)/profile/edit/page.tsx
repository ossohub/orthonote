"use client";

import { Suspense, useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, ArrowLeft, Plus, X, Camera, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { createClient } from "@/lib/supabase/client";
import { getInitials } from "@/lib/utils";
import { RESIDENCY_YEARS, type ResidencyYear, type ProfessionalRole } from "@/lib/types";
import Link from "next/link";

const SPECIALTIES = [
  "Ombro e Cotovelo", "Joelho", "Coluna", "Quadril",
  "Mão e Punho", "Pé e Tornozelo", "Tumor Ósseo",
  "Ortopedia Pediátrica", "Trauma", "Medicina Esportiva",
];

const PROFESSIONAL_ROLE_OPTIONS: { value: ProfessionalRole; label: string }[] = [
  { value: "medico_ortopedista",        label: "Médico ortopedista" },
  { value: "medico_residente",          label: "Médico residente" },
  { value: "medico_outra_especialidade", label: "Médico de outra especialidade" },
  { value: "estudante_medicina",        label: "Estudante de medicina" },
  { value: "fisioterapeuta",            label: "Fisioterapeuta" },
  { value: "enfermeiro",                label: "Enfermeiro(a)" },
  { value: "outro_profissional_saude",  label: "Outro profissional de saúde" },
];

const CRM_RE = /^[0-9]{4,10}(\/[A-Za-z]{2})?$/;

const schema = z.object({
  full_name:  z.string().min(3),
  crm:        z.string(),
  bio:        z.string().max(280).optional(),
  city_state: z.string().optional(),
  rqe:        z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function EditProfilePage() {
  return (
    <Suspense fallback={null}>
      <EditProfileForm />
    </Suspense>
  );
}

function EditProfileForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const welcome = searchParams.get("bemvindo") === "1";
  const supabase = createClient();
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [residencyYear, setResidencyYear] = useState<ResidencyYear | "">("");
  const [professionalRole, setProfessionalRole] = useState<ProfessionalRole>("outro_profissional_saude");
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [crmDefinido, setCrmDefinido] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }
      setUserId(user.id);

      const { data: profile } = await supabase
        .from("profiles").select("*").eq("id", user.id).single();

      if (profile) {
        reset({
          full_name:  profile.full_name,
          crm:        profile.crm ?? "",
          bio:        profile.bio ?? "",
          city_state: profile.city_state ?? "",
          rqe:        profile.rqe ?? "",
        });
        setSpecialties(profile.specialties ?? []);
        setResidencyYear((profile.residency_year as ResidencyYear) ?? "");
        setProfessionalRole((profile.professional_role as ProfessionalRole) ?? "outro_profissional_saude");
        setFullName(profile.full_name);
        setPhotoUrl(profile.photo_url ?? null);
        setCrmDefinido(Boolean(profile.crm && profile.crm.trim()));
      }
      setLoading(false);
    }
    loadProfile();
  }, [router, supabase, reset]);

  function toggleSpecialty(s: string) {
    setSpecialties((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  function handleAvatarSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("A imagem deve ter no máximo 5MB");
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  async function onSubmit(data: FormData) {
    const crmInformado = data.crm.trim();
    if (!crmDefinido && !CRM_RE.test(crmInformado)) {
      toast.error("Informe o CRM numérico, com UF opcional (ex.: 123456/SP).");
      return;
    }

    let newPhotoUrl = photoUrl;

    if (avatarFile) {
      setUploadingAvatar(true);
      const ext = avatarFile.name.split(".").pop() ?? "jpg";
      const path = `${userId}/${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase
        .storage.from("avatars")
        .upload(path, avatarFile, { cacheControl: "3600", upsert: true });

      setUploadingAvatar(false);

      if (uploadError) {
        toast.error("Erro ao enviar a foto de perfil");
        return;
      }

      const { data: publicUrlData } = supabase.storage.from("avatars").getPublicUrl(path);
      newPhotoUrl = publicUrlData.publicUrl;
    }

    const perfil: {
      full_name: string;
      bio: string | null;
      city_state: string | null;
      rqe: string | null;
      photo_url: string | null;
      specialties: string[];
      residency_year: ResidencyYear | null;
      professional_role: ProfessionalRole;
      crm?: string;
    } = {
      full_name:   data.full_name,
      bio:         data.bio || null,
      city_state:  data.city_state || null,
      rqe:         data.rqe || null,
      photo_url:   newPhotoUrl,
      specialties,
      residency_year: residencyYear || null,
      professional_role: professionalRole,
    };
    if (!crmDefinido) perfil.crm = crmInformado;

    const { error } = await supabase
      .from("profiles")
      .update(perfil)
      .eq("id", userId);

    if (error) { toast.error("Erro ao salvar perfil"); return; }
    toast.success("Perfil atualizado com sucesso!");
    router.push(`/profile/${userId}`);
  }

  if (loading) {
    return (
      <div className="min-h-screen ossohub-canvas flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-ossohub-green" />
      </div>
    );
  }

  return (
    <div className="ossohub-canvas min-h-screen py-6">
      <div className="ossohub-container max-w-lg">
        <Link href={`/profile/${userId}`}
          className="inline-flex items-center gap-2 text-sm text-ossohub-slate hover:text-ossohub-navy mb-5 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Voltar ao perfil
        </Link>

        <h1 className="text-2xl font-bold text-ossohub-navy mb-6">Editar perfil</h1>

        {welcome && (
          <div className="mb-5 rounded-xl border border-ossohub-green/30 bg-ossohub-green-light/50 p-4 flex gap-3">
            <Sparkles className="h-5 w-5 text-ossohub-green shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ossohub-navy">Bem-vindo(a) ao OssoHub!</p>
              <p className="text-sm text-ossohub-slate mt-0.5">
                Sua conta foi criada com o Google. Antes de continuar, confirme seu CRM e sua
                categoria profissional abaixo — isso é obrigatório pra liberar o resto da plataforma.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Foto de perfil */}
          <div className="ossohub-card p-5 flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage src={avatarPreview ?? photoUrl ?? undefined} />
                <AvatarFallback className="text-lg">{getInitials(fullName || "U")}</AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingAvatar}
                className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-ossohub-green text-white shadow hover:bg-ossohub-green-dark transition-colors disabled:opacity-60"
                aria-label="Trocar foto de perfil"
              >
                {uploadingAvatar ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarSelect}
              />
            </div>
            <div>
              <p className="text-sm font-medium text-ossohub-navy">Foto de perfil</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-sm text-ossohub-green hover:underline"
              >
                Alterar foto
              </button>
              <p className="text-xs text-ossohub-slate mt-0.5">JPG ou PNG, até 5MB</p>
            </div>
          </div>

          {/* Nome */}
          <div className="ossohub-card p-5">
            <label className="block text-sm font-medium text-ossohub-navy mb-1.5">Nome completo *</label>
            <input {...register("full_name")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition" />
            {errors.full_name && <p className="mt-1 text-xs text-red-500">{errors.full_name.message}</p>}
          </div>

          {/* CRM + RQE */}
          <div className="ossohub-card p-5 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ossohub-navy mb-1.5">CRM{crmDefinido ? "" : " *"}</label>
              <input {...register("crm")} readOnly={crmDefinido} aria-readonly={crmDefinido} placeholder="12345/SP"
                className={`w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none ${crmDefinido ? "bg-slate-50 text-ossohub-slate" : "bg-white focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10"}`} />
              <p className="mt-1 text-xs text-ossohub-slate">
                {crmDefinido
                  ? "O CRM não pode ser alterado por aqui. A verificação é feita pela equipe OssoHub."
                  : "Informe o CRM uma vez. Depois de salvo, ele não pode ser trocado por aqui."}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-ossohub-navy mb-1.5">RQE</label>
              <input {...register("rqe")} placeholder="12345"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition" />
            </div>
          </div>

          {/* Categoria profissional + Cidade */}
          <div className="ossohub-card p-5 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ossohub-navy mb-1.5">Categoria profissional</label>
              <select
                value={professionalRole}
                onChange={(e) => setProfessionalRole(e.target.value as ProfessionalRole)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition"
              >
                {PROFESSIONAL_ROLE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ossohub-navy mb-1.5">Cidade/Estado</label>
              <input {...register("city_state")} placeholder="São Paulo, SP"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition" />
            </div>
          </div>

          {/* Ano de residência — usado no ranking segmentado e no currículo do perfil */}
          <div className="ossohub-card p-5">
            <label className="block text-sm font-medium text-ossohub-navy mb-1.5">Ano de residência</label>
            <select
              value={residencyYear}
              onChange={(e) => setResidencyYear(e.target.value as ResidencyYear | "")}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition"
            >
              <option value="">Não informar</option>
              {RESIDENCY_YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          {/* Bio */}
          <div className="ossohub-card p-5">
            <label className="block text-sm font-medium text-ossohub-navy mb-1.5">
              Bio <span className="text-ossohub-slate font-normal">(máx. 280 caracteres)</span>
            </label>
            <textarea {...register("bio")} rows={3} placeholder="Conte brevemente sobre você..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-ossohub-green-dark focus:ring-4 focus:ring-ossohub-green/10 transition resize-none" />
            {errors.bio && <p className="mt-1 text-xs text-red-500">{errors.bio.message}</p>}
          </div>

          {/* Especialidades */}
          <div className="ossohub-card p-5">
            <label className="block text-sm font-medium text-ossohub-navy mb-3">Especialidades</label>
            <div className="flex flex-wrap gap-2">
              {SPECIALTIES.map((s) => {
                const selected = specialties.includes(s);
                return (
                  <button key={s} type="button" onClick={() => toggleSpecialty(s)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      selected
                        ? "border-ossohub-green bg-ossohub-green text-white"
                        : "border-slate-300 bg-white text-slate-600 hover:border-ossohub-green"
                    }`}>
                    {selected ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancelar</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Salvando...</> : "Salvar alterações"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
