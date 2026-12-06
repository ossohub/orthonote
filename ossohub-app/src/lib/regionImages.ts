// Figuras das abas por região (Joelho, Ombro e cotovelo, ...).
// Tabela public.region_images + bucket PRIVADO "regiao-figuras" no Supabase.
// O banco decide quem vê o quê: as figuras dos livros são só para administradores;
// visitantes só recebem imagens marcadas como públicas e não ocultas.
import { createClient } from "@/lib/supabase/client";
import type { RegionImage } from "@/lib/types";
import { prepararImagem } from "@/lib/procedureImages";

export const BUCKET_REGIAO = "regiao-figuras";
const VALIDADE_LINK = 60 * 60 * 6; // 6 h

export type FiguraReg = RegionImage & { url: string | null; thumbUrl: string | null };

/** Busca as figuras de um tema já com links assinados. */
export async function carregarFigurasReg(regiao: string, temaId: string): Promise<FiguraReg[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("region_images")
    .select("*")
    .eq("regiao", regiao)
    .eq("tema_id", temaId)
    .order("sort", { ascending: true })
    .order("created_at", { ascending: true });
  if (error || !data?.length) return [];
  const linhas = data as RegionImage[];
  const caminhos = Array.from(new Set(linhas.flatMap((l) => [l.storage_path, l.thumb_path].filter(Boolean) as string[])));
  const mapa = new Map<string, string>();
  // Em lotes, para temas com muitas figuras.
  for (let i = 0; i < caminhos.length; i += 100) {
    const { data: assinados } = await supabase.storage.from(BUCKET_REGIAO).createSignedUrls(caminhos.slice(i, i + 100), VALIDADE_LINK);
    for (const a of assinados ?? []) if (a.path && a.signedUrl) mapa.set(a.path, a.signedUrl);
  }
  return linhas.map((l) => ({
    ...l,
    url: mapa.get(l.storage_path) ?? null,
    thumbUrl: (l.thumb_path && mapa.get(l.thumb_path)) || mapa.get(l.storage_path) || null,
  }));
}

const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

async function enviarArquivos(regiao: string, temaId: string, arquivo: File) {
  const supabase = createClient();
  const img = await prepararImagem(arquivo);
  const base = `upload/${regiao}/${temaId}/${novoId()}`;
  const storage_path = `${base}.${img.ext}`;
  const thumb_path = `${base}-t.${img.ext}`;
  const st = supabase.storage.from(BUCKET_REGIAO);
  const a = await st.upload(storage_path, img.full, { contentType: img.tipo, cacheControl: "31536000" });
  if (a.error) throw new Error(a.error.message);
  const b = await st.upload(thumb_path, img.thumb, { contentType: img.tipo, cacheControl: "31536000" });
  if (b.error) { await st.remove([storage_path]); throw new Error(b.error.message); }
  return { storage_path, thumb_path, width: img.width, height: img.height, st };
}

/** Envia uma imagem nova (só administrador — o banco bloqueia os demais). */
export async function incluirFiguraReg(arquivo: File, dados: { regiao: string; tema_id: string; secao_index: number | null; caption?: string; sort?: number }) {
  const env = await enviarArquivos(dados.regiao, dados.tema_id, arquivo);
  const { error } = await createClient().from("region_images").insert({
    regiao: dados.regiao, tema_id: dados.tema_id, secao_index: dados.secao_index, caption: dados.caption ?? "",
    sort: dados.sort ?? Date.now() % 1_000_000, source: "upload", visibility: "admin",
    storage_path: env.storage_path, thumb_path: env.thumb_path, width: env.width, height: env.height,
  });
  if (error) { await env.st.remove([env.storage_path, env.thumb_path]); throw new Error(error.message); }
}

/** Troca o arquivo de uma figura existente, mantendo legenda e posição. */
export async function substituirArquivoReg(fig: RegionImage, arquivo: File) {
  const env = await enviarArquivos(fig.regiao, fig.tema_id, arquivo);
  const { error } = await createClient().from("region_images")
    .update({ storage_path: env.storage_path, thumb_path: env.thumb_path, width: env.width, height: env.height }).eq("id", fig.id);
  if (error) { await env.st.remove([env.storage_path, env.thumb_path]); throw new Error(error.message); }
  await env.st.remove([fig.storage_path, fig.thumb_path].filter(Boolean) as string[]);
}

export async function atualizarFiguraReg(id: string, campos: Partial<Pick<RegionImage, "caption" | "secao_index" | "visibility" | "hidden" | "sort">>) {
  const { error } = await createClient().from("region_images").update(campos).eq("id", id);
  if (error) throw new Error(error.message);
}

/** Exclui de vez: apaga o registro e os arquivos. */
export async function excluirFiguraReg(fig: RegionImage) {
  const supabase = createClient();
  const { error } = await supabase.from("region_images").delete().eq("id", fig.id);
  if (error) throw new Error(error.message);
  await supabase.storage.from(BUCKET_REGIAO).remove([fig.storage_path, fig.thumb_path].filter(Boolean) as string[]);
}
