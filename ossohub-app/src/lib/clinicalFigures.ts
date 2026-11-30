import fs from "fs";
import path from "path";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/** Resolve um arquivo de figura de classificação fora de public/. */
export function resolveClinicalFigure(file: string): { abs: string; contentType: string } | null {
  if (typeof file !== "string" || file.length === 0 || file.length > 200) return null;
  if (file !== path.basename(file)) return null;
  if (file.includes("..") || file.includes("\0")) return null;
  const contentType = TYPES[path.extname(file).toLowerCase()];
  if (!contentType) return null;
  const root = path.resolve(process.cwd(), "private", "clinical-figures", "cl");
  const abs = path.resolve(root, file);
  if (!abs.startsWith(root + path.sep)) return null;
  try {
    if (!fs.statSync(abs).isFile()) return null;
  } catch {
    return null;
  }
  return { abs, contentType };
}
