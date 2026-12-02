const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

/** Recodifica a imagem no canvas. Isso descarta EXIF, inclusive GPS. */
export async function prepareImageFile(file: File, maxBytes: number): Promise<File> {
  if (!ALLOWED.has(file.type)) {
    throw new Error("Use apenas JPEG, PNG ou WebP.");
  }
  if (file.size > maxBytes) {
    throw new Error(`A imagem deve ter no máximo ${Math.round(maxBytes / (1024 * 1024))}MB.`);
  }

  const bitmap = await createImageBitmap(file);
  const maxEdge = 2048;
  let width = bitmap.width;
  let height = bitmap.height;
  const edge = Math.max(width, height);
  if (edge > maxEdge) {
    const scale = maxEdge / edge;
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Não foi possível processar a imagem.");
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const type = file.type === "image/png" ? "image/png" : file.type === "image/webp" ? "image/webp" : "image/jpeg";
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error("Não foi possível processar a imagem."));
    }, type, 0.9);
  });

  const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
  return new File([blob], `imagem.${ext}`, { type, lastModified: Date.now() });
}

export function imageExtension(file: File): "jpg" | "png" | "webp" {
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  return "jpg";
}
