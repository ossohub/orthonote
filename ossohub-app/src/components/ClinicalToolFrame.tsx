"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { TOOL_GROUPS, type ToolSlug } from "@/lib/clinicalTool";

const ALL_SLUGS = TOOL_GROUPS.flatMap((g) => g.items.map((i) => i.slug));

// "admin" é uma rota escondida (não aparece na Sidebar, mas /tools/admin
// funciona) — usa o próprio nome "admin" como código de aba (showTab('admin')
// no index.html), por isso não precisa de entrada em SLUG_TO_TOOL_CODE.
const HIDDEN_SLUGS = ["admin"];

// Mapeia o slug da URL (/tools/anamnese) para o código interno que o
// index.html da ferramenta clínica usa na função showTab(...).
const SLUG_TO_TOOL_CODE: Record<ToolSlug, string> = {
  anamnese: "anam",
  medicamentos: "med",
  documentos: "doc",
  "texto-salvo": "nota",
  classificacoes: "class",
  pediatria: "pediatria",
  "vias-acesso": "via",
  "exame-fisico": "pe",
  calculadora: "calc",
  algoritmos: "algoritmos",
  pdf: "pdf",
};

// Mantém a ferramenta clínica (index.html) montada em UM único iframe
// durante toda a navegação dentro do app — ele só fica escondido (não
// desmontado) quando o usuário sai de /tools/*. Isso evita que trocar de
// ferramenta na sidebar derrube a sessão e peça login de novo.
export function ClinicalToolFrame() {
  const pathname = usePathname();
  const { user } = useUser();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const iframeLoaded = useRef(false);
  const loginSeq = useRef(0);
  const retryLogin = useRef<() => void>(() => {});

  const match = pathname.match(/^\/tools\/([^/]+)/);
  const slug = match?.[1] as ToolSlug | undefined;
  const isToolsRoute =
    !!slug && (ALL_SLUGS.includes(slug) || HIDDEN_SLUGS.includes(slug));

  // Pra slugs "escondidos" (ex: admin) o código da aba é o próprio slug —
  // só as ferramentas normais precisam do mapeamento em SLUG_TO_TOOL_CODE.
  function toolCodeFor(s: string): string {
    return (SLUG_TO_TOOL_CODE as Record<string, string>)[s] ?? s;
  }

  async function legacyBrowserMigration(): Promise<boolean> {
    try {
      const res = await fetch("/clinical-config.js", { cache: "no-store" });
      if (!res.ok) return false;
      return /OSSOHUB_LEGACY_BROWSER_MIGRATION\s*=\s*true\b/.test(await res.text());
    } catch {
      return false;
    }
  }

  async function postAutoLogin() {
    const win = iframeRef.current?.contentWindow;
    if (!user || !win) return;
    const seq = ++loginSeq.current;
    const tool = isToolsRoute && slug ? toolCodeFor(slug) : undefined;
    let payload: Record<string, unknown> = { type: "ossohub-auto-login", mode: "unavailable", tool };
    try {
      const res = await fetch("/api/clinical/room", { credentials: "same-origin" });
      if (seq !== loginSeq.current) return;
      if (res.ok) {
        const body = await res.json();
        if (typeof body.key === "string" && body.key.length > 0) {
          const legacy = await legacyBrowserMigration();
          payload = {
            type: "ossohub-auto-login",
            mode: "session",
            key: body.key,
            ciphertext: typeof body.ciphertext === "string" ? body.ciphertext : null,
            legacyMigration: legacy,
            ...(legacy ? { legacyRoomId: user.id } : {}),
            tool,
          };
        }
      }
    } catch {
      // A sala não abre no Firestore com senha derivada do user id.
    }
    if (seq !== loginSeq.current) return;
    win.postMessage(payload, window.location.origin);
  }

  useEffect(() => {
    retryLogin.current = () => {
      void postAutoLogin();
    };
  });

  useEffect(() => {
    function onMessage(ev: MessageEvent) {
      if (ev.origin !== window.location.origin) return;
      if (ev.source !== iframeRef.current?.contentWindow) return;
      const data = ev.data;
      if (!data) return;
      if (data.type === "ossohub-room-retry") {
        retryLogin.current();
        return;
      }
      if (data.type !== "ossohub-room-save" || typeof data.ciphertext !== "string") return;
      const id = typeof data.id === "string" ? data.id : "";
      const enviado = data.ciphertext;
      const source = ev.source as Window | null;
      fetch("/api/clinical/room", {
        method: "PUT",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ciphertext: enviado }),
      })
        .then(async (res) => {
          if (!res.ok) {
            source?.postMessage({ type: "ossohub-room-saved", id, ok: false }, window.location.origin);
            return;
          }
          const again = await fetch("/api/clinical/room", { credentials: "same-origin" });
          const body = again.ok ? await again.json() : null;
          const gravado = body && typeof body.ciphertext === "string" ? body.ciphertext : "";
          source?.postMessage(
            { type: "ossohub-room-saved", id, ok: gravado === enviado, ciphertext: gravado },
            window.location.origin
          );
        })
        .catch(() => {
          source?.postMessage({ type: "ossohub-room-saved", id, ok: false }, window.location.origin);
        });
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Dispara o auto-login assim que (a) o iframe já carregou e (b) o usuário
  // do Supabase já foi resolvido — o que acontecer por último dispara aqui.
  useEffect(() => {
    if (iframeLoaded.current) postAutoLogin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // Troca de ferramenta pela sidebar não recarrega o iframe — só manda uma
  // mensagem pedindo pra trocar de aba internamente.
  useEffect(() => {
    if (!isToolsRoute || !slug || !iframeLoaded.current) return;
    iframeRef.current?.contentWindow?.postMessage(
      { type: "ossohub-show-tool", tool: toolCodeFor(slug) },
      window.location.origin
    );
  }, [slug, isToolsRoute]);

  function handleLoad() {
    iframeLoaded.current = true;
    postAutoLogin();
  }

  return (
    <iframe
      ref={iframeRef}
      src="/index.html"
      onLoad={handleLoad}
      title="Ferramenta Clínica"
      className="oh-tool-frame w-full border-0 block"
      // calc(100dvh - 4rem): dá ao iframe uma altura explícita baseada
      // no viewport, independente da cadeia de pais — necessário para
      // iOS Safari, que não consegue resolver height:100% quando os pais
      // não têm altura explícita (problema clássico em iframes no iPhone).
      // 4rem = h-16 do Navbar. dvh (dynamic viewport height) desconta
      // automaticamente a barra de endereços/tabs do Safari.
      style={isToolsRoute ? { display: "block" } : { height: 0, display: "none" }}
      // allow-same-origin fica. Sem ele o iframe tem origem opaca: o cookie
      // de sessão não vai nas figuras /img/cl/, o localStorage (perfil,
      // modelos, sala local) não persiste, o login admin do Firebase não
      // persiste, e o postMessage precisaria de targetOrigin "*".
      sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-popups-to-escape-sandbox allow-downloads"
    />
  );
}
