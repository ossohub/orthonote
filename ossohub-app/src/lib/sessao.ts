// Controle de duração da sessão (login).
//
// Sem "Manter conectado": os cookies de login viram cookies de sessão (somem
// ao fechar o navegador) e a sessão expira após 2 h sem uso ou 12 h desde o
// login. Com "Manter conectado": até 7 dias sem uso e no máximo 30 dias.
// A verificação é feita no servidor (proxy) a cada navegação.

export const COOKIE_LEMBRAR = "oh_lembrar";     // "1" = manter conectado
export const COOKIE_INICIO = "oh_inicio";       // epoch ms do login
export const COOKIE_ATIVIDADE = "oh_atividade"; // epoch ms da última navegação

const H = 60 * 60 * 1000;
export const LIMITES = {
  normal: { ocioso: 2 * H, maximo: 12 * H },
  lembrar: { ocioso: 7 * 24 * H, maximo: 30 * 24 * H },
};
export const MAX_AGE_LEMBRAR_S = 30 * 24 * 60 * 60;

type Opcoes = { maxAge?: number; expires?: Date; [k: string]: unknown };

/** Ajusta as opções dos cookies de autenticação conforme "manter conectado". */
export function opcoesCookieAuth<T extends Opcoes>(opcoes: T | undefined, lembrar: boolean): T {
  const o = { ...(opcoes ?? {}) } as T;
  // maxAge 0 = remoção do cookie (logout): mantém como está
  if (o.maxAge === 0) return o;
  if (!lembrar) {
    delete o.maxAge;
    delete o.expires;
  } else {
    o.maxAge = Math.min(o.maxAge ?? MAX_AGE_LEMBRAR_S, MAX_AGE_LEMBRAR_S);
    delete o.expires;
  }
  return o;
}

/** Decide se a sessão expirou. Retorna o motivo ou null. */
export function sessaoExpirada(lembrar: boolean, inicio: number | null, atividade: number | null, agora = Date.now()) {
  const lim = lembrar ? LIMITES.lembrar : LIMITES.normal;
  if (!inicio || !atividade) return "sem-registro";
  if (agora - inicio > lim.maximo) return "maximo";
  if (agora - atividade > lim.ocioso) return "ocioso";
  return null;
}

/** No navegador: grava a escolha "manter conectado" e o início da sessão (chamar antes do login). */
export function marcarInicioSessao(lembrar: boolean) {
  const idade = lembrar ? `; Max-Age=${MAX_AGE_LEMBRAR_S}` : "";
  const base = `; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  const agora = String(Date.now());
  document.cookie = `${COOKIE_LEMBRAR}=${lembrar ? "1" : "0"}${idade}${base}`;
  document.cookie = `${COOKIE_INICIO}=${agora}${idade}${base}`;
  document.cookie = `${COOKIE_ATIVIDADE}=${agora}${idade}${base}`;
}

/** No navegador: limpa os marcadores (logout). */
export function limparMarcadoresSessao() {
  for (const n of [COOKIE_LEMBRAR, COOKIE_INICIO, COOKIE_ATIVIDADE]) {
    document.cookie = `${n}=; Path=/; Max-Age=0`;
  }
}
