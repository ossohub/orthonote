import fs from "fs/promises";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { resolveClinicalFigure } from "@/lib/clinicalFigures";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function hasSession(): Promise<boolean> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return false;
  }
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return !!user;
  } catch {
    return false;
  }
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> }
) {
  if (!(await hasSession())) {
    return new NextResponse("Não autorizado", {
      status: 401,
      headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
    });
  }

  const { file } = await context.params;
  let name = file;
  try {
    name = decodeURIComponent(file);
  } catch {
    return new NextResponse("Não encontrado", { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  const resolved = resolveClinicalFigure(name);
  if (!resolved) {
    return new NextResponse("Não encontrado", {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const bytes = new Uint8Array(await fs.readFile(resolved.abs));
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": resolved.contentType,
      "Cache-Control": "private, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
