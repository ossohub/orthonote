export interface Point2D {
  x: number;
  y: number;
}

export interface PixelSpacing {
  rowMm: number;
  colMm: number;
  source: "PixelSpacing" | "ImagerPixelSpacing" | "manual";
}

export interface ViewTransform {
  zoom: number;
  panX: number;
  panY: number;
  rotationDeg: number; // 0, 90, 180, 270
  flipH: boolean;
  flipV: boolean;
}

export const DEFAULT_VIEW_TRANSFORM: ViewTransform = {
  zoom: 1,
  panX: 0,
  panY: 0,
  rotationDeg: 0,
  flipH: false,
  flipV: false,
};

/**
 * Converte um ponto em coordenadas da imagem (pixels, origem no canto superior
 * esquerdo) para coordenadas do canvas (tela), aplicando pan, zoom, rotação e
 * espelhamento em torno do centro.
 */
export function imageToScreenPoint(
  pt: Point2D,
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  transform: ViewTransform,
): Point2D {
  const fitScale = computeFitScale(imageWidth, imageHeight, canvasWidth, canvasHeight, transform.rotationDeg);
  const scale = fitScale * transform.zoom;

  // Coordenada centrada na imagem
  let cx = pt.x - imageWidth / 2;
  let cy = pt.y - imageHeight / 2;

  // Espelhamento antes da rotação (mesma ordem do canvas)
  if (transform.flipH) cx = -cx;
  if (transform.flipV) cy = -cy;

  // Rotação
  const rad = (transform.rotationDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const rx = cx * cos - cy * sin;
  const ry = cx * sin + cy * cos;

  return {
    x: canvasWidth / 2 + transform.panX + rx * scale,
    y: canvasHeight / 2 + transform.panY + ry * scale,
  };
}

/**
 * Converte um ponto do canvas (tela) de volta para coordenadas da imagem.
 * Inversa exata de `imageToScreenPoint`.
 */
export function screenToImagePoint(
  pt: Point2D,
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  transform: ViewTransform,
): Point2D {
  const fitScale = computeFitScale(imageWidth, imageHeight, canvasWidth, canvasHeight, transform.rotationDeg);
  const scale = fitScale * transform.zoom || 1;

  const rx = (pt.x - canvasWidth / 2 - transform.panX) / scale;
  const ry = (pt.y - canvasHeight / 2 - transform.panY) / scale;

  // Rotação inversa
  const rad = (-transform.rotationDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  let cx = rx * cos - ry * sin;
  let cy = rx * sin + ry * cos;

  if (transform.flipH) cx = -cx;
  if (transform.flipV) cy = -cy;

  return {
    x: cx + imageWidth / 2,
    y: cy + imageHeight / 2,
  };
}

export function computeFitScale(
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
  rotationDeg: number,
): number {
  if (imageWidth <= 0 || imageHeight <= 0 || canvasWidth <= 0 || canvasHeight <= 0) return 1;
  const normalized = ((rotationDeg % 360) + 360) % 360;
  const swapped = normalized === 90 || normalized === 270;
  const effW = swapped ? imageHeight : imageWidth;
  const effH = swapped ? imageWidth : imageHeight;
  return Math.min(canvasWidth / effW, canvasHeight / effH);
}

/** Distância euclidiana em pixels entre dois pontos. */
export function distancePixels(a: Point2D, b: Point2D): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/**
 * Distância física em mm considerando espaçamento possivelmente anisotrópico
 * (`colMm` no eixo X e `rowMm` no eixo Y). Retorna `null` se não houver calibração.
 */
export function distanceMm(
  a: Point2D,
  b: Point2D,
  spacing: PixelSpacing | null,
): number | null {
  if (!spacing || spacing.colMm <= 0 || spacing.rowMm <= 0) return null;
  const dxMm = (b.x - a.x) * spacing.colMm;
  const dyMm = (b.y - a.y) * spacing.rowMm;
  return Math.hypot(dxMm, dyMm);
}

/**
 * Calibração manual: dado um segmento medido em pixels e o comprimento real
 * conhecido em milímetros, retorna o `PixelSpacing` isotrópico resultante.
 */
export function calibrateFromReference(
  a: Point2D,
  b: Point2D,
  knownLengthMm: number,
): PixelSpacing | null {
  const px = distancePixels(a, b);
  if (!Number.isFinite(knownLengthMm) || knownLengthMm <= 0 || px <= 0.001) return null;
  const mmPerPx = knownLengthMm / px;
  return { rowMm: mmPerPx, colMm: mmPerPx, source: "manual" };
}

/**
 * Ângulo de 3 pontos (A — vértice V — B) em graus no intervalo [0, 180].
 * Se `spacing` for fornecido, aplica escala física para corrigir pixels anisotrópicos.
 */
export function angleThreePointsDeg(
  a: Point2D,
  vertex: Point2D,
  b: Point2D,
  spacing: PixelSpacing | null = null,
): number | null {
  const sx = spacing?.colMm ?? 1;
  const sy = spacing?.rowMm ?? 1;
  const ux = (a.x - vertex.x) * sx;
  const uy = (a.y - vertex.y) * sy;
  const vx = (b.x - vertex.x) * sx;
  const vy = (b.y - vertex.y) * sy;

  const magU = Math.hypot(ux, uy);
  const magV = Math.hypot(vx, vy);
  if (magU < 1e-6 || magV < 1e-6) return null;

  const cosTheta = Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (magU * magV)));
  return (Math.acos(cosTheta) * 180) / Math.PI;
}

/**
 * Ângulo de Cobb (4 pontos: reta superior A→B e reta inferior C→D) em graus [0, 90].
 * Independe da direção em que o usuário traçou cada reta (esquerda→direita ou direita→esquerda).
 */
export function cobbAngleDeg(
  line1Start: Point2D,
  line1End: Point2D,
  line2Start: Point2D,
  line2End: Point2D,
  spacing: PixelSpacing | null = null,
): number | null {
  const sx = spacing?.colMm ?? 1;
  const sy = spacing?.rowMm ?? 1;
  const ux = (line1End.x - line1Start.x) * sx;
  const uy = (line1End.y - line1Start.y) * sy;
  const vx = (line2End.x - line2Start.x) * sx;
  const vy = (line2End.y - line2Start.y) * sy;

  const magU = Math.hypot(ux, uy);
  const magV = Math.hypot(vx, vy);
  if (magU < 1e-6 || magV < 1e-6) return null;

  const absCos = Math.max(0, Math.min(1, Math.abs(ux * vx + uy * vy) / (magU * magV)));
  return (Math.acos(absCos) * 180) / Math.PI;
}

export function formatDistanceLabel(
  a: Point2D,
  b: Point2D,
  spacing: PixelSpacing | null,
): string {
  const mm = distanceMm(a, b, spacing);
  if (mm !== null) {
    return mm >= 100 ? `${(mm / 10).toFixed(2)} cm (${mm.toFixed(1)} mm)` : `${mm.toFixed(1)} mm`;
  }
  return `${distancePixels(a, b).toFixed(1)} px`;
}
