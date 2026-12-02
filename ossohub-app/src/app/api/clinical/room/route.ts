import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { createClient } from "@/lib/supabase/server";

// Cifra em repouso: a chave volta para o dono autenticado. Não é ponta a ponta.

export const dynamic = "force-dynamic";

const CIPHER_RE = /^v3:[A-Za-z0-9+/]+=*:[A-Za-z0-9+/]+=*$/;
const MAX_CIPHER_CHARS = 1_500_000;

async function sessionUser() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  return { supabase, user };
}

function noStore(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET() {
  try {
    const session = await sessionUser();
    if (!session) return noStore({ error: "Não autorizado" }, 401);

    const { supabase, user } = session;
    const selectedKey = await supabase
      .from("clinical_room_keys")
      .select("key_b64")
      .eq("user_id", user.id)
      .maybeSingle();
    if (selectedKey.error) return noStore({ error: "Sala indisponível" }, 503);
    let keyRow = selectedKey.data;

    if (!keyRow) {
      const keyB64 = randomBytes(32).toString("base64");
      const inserted = await supabase
        .from("clinical_room_keys")
        .insert({ user_id: user.id, key_b64: keyB64 })
        .select("key_b64")
        .maybeSingle();
      if (inserted.error) {
        const again = await supabase
          .from("clinical_room_keys")
          .select("key_b64")
          .eq("user_id", user.id)
          .maybeSingle();
        if (again.error || !again.data) return noStore({ error: "Sala indisponível" }, 503);
        keyRow = again.data;
      } else {
        keyRow = inserted.data;
      }
    }

    const { data: room, error: roomError } = await supabase
      .from("clinical_rooms")
      .select("ciphertext")
      .eq("user_id", user.id)
      .maybeSingle();
    if (roomError) return noStore({ error: "Sala indisponível" }, 503);

    return noStore({
      key: keyRow?.key_b64 ?? null,
      ciphertext: room?.ciphertext ?? null,
    });
  } catch {
    return noStore({ error: "Não autorizado" }, 401);
  }
}

export async function PUT(request: Request) {
  try {
    const session = await sessionUser();
    if (!session) return noStore({ error: "Não autorizado" }, 401);

    const body = await request.json().catch(() => null);
    const ciphertext = body && typeof body.ciphertext === "string" ? body.ciphertext : "";
    if (!CIPHER_RE.test(ciphertext) || ciphertext.length > MAX_CIPHER_CHARS) {
      return noStore({ error: "Ciphertext inválido" }, 400);
    }

    const { error } = await session.supabase
      .from("clinical_rooms")
      .upsert(
        { user_id: session.user.id, ciphertext, updated_at: new Date().toISOString() },
        { onConflict: "user_id" }
      );
    if (error) return noStore({ error: "Não foi possível salvar" }, 503);
    return noStore({ ok: true });
  } catch {
    return noStore({ error: "Não autorizado" }, 401);
  }
}
