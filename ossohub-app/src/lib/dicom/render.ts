export interface WindowPreset {
  id: "auto" | "osso" | "partes-moles" | "pulmao" | "cranio";
  label: string;
  ww: number | null;
  wl: number | null;
}

export const WINDOW_PRESETS: WindowPreset[] = [
  { id: "auto", label: "Auto / DICOM", ww: null, wl: null },
  { id: "osso", label: "Osso", ww: 2000, wl: 400 },
  { id: "partes-moles", label: "Partes Moles", ww: 400, wl: 40 },
  { id: "pulmao", label: "Pulmão", ww: 1500, wl: -600 },
  { id: "cranio", label: "Crânio", ww: 80, wl: 40 },
];

export interface WindowLevel {
  ww: number;
  wl: number;
}

/**
 * Aplica janelamento linear DICOM (VOI LUT) de um valor calibrado (HU / intensidade)
 * para escala de cinza 0..255, considerando MONOCHROME1 e inversão manual.
 */
export function applyWindowLevelToValue(
  value: number,
  ww: number,
  wl: number,
  invert: boolean,
): number {
  const safeWw = Math.max(1, ww);
  const low = wl - safeWw / 2;
  const high = wl + safeWw / 2;
  let normalized: number;
  if (value <= low) {
    normalized = 0;
  } else if (value >= high) {
    normalized = 255;
  } else {
    normalized = Math.round(((value - low) / safeWw) * 255);
  }
  return invert ? 255 - normalized : normalized;
}

/**
 * Converte buffer de intensidades (monocromático ou RGB) para um buffer RGBA
 * pronto para `ImageData` / `<canvas>`, aplicando W/L e inversão.
 */
export function renderPixelsToRgba(params: {
  pixels: Float32Array | Uint8Array;
  width: number;
  height: number;
  samplesPerPixel: 1 | 3;
  photometric: string;
  ww: number;
  wl: number;
  invert: boolean;
  output?: Uint8ClampedArray;
}): Uint8ClampedArray {
  const { pixels, width, height, samplesPerPixel, photometric, ww, wl, invert } = params;
  const count = width * height;
  const out =
    params.output && params.output.length === count * 4
      ? params.output
      : new Uint8ClampedArray(count * 4);

  if (samplesPerPixel === 3) {
    const safeWw = Math.max(1, ww);
    const low = wl - safeWw / 2;
    for (let i = 0; i < count; i++) {
      const src = i * 3;
      const dst = i * 4;
      let r = Math.max(0, Math.min(255, Math.round(((pixels[src] - low) / safeWw) * 255)));
      let g = Math.max(0, Math.min(255, Math.round(((pixels[src + 1] - low) / safeWw) * 255)));
      let b = Math.max(0, Math.min(255, Math.round(((pixels[src + 2] - low) / safeWw) * 255)));
      if (invert) {
        r = 255 - r;
        g = 255 - g;
        b = 255 - b;
      }
      out[dst] = r;
      out[dst + 1] = g;
      out[dst + 2] = b;
      out[dst + 3] = 255;
    }
    return out;
  }

  const isMono1 = photometric.toUpperCase() === "MONOCHROME1";
  const effectiveInvert = isMono1 ? !invert : invert;
  const safeWw = Math.max(1, ww);
  const low = wl - safeWw / 2;
  const high = wl + safeWw / 2;

  for (let i = 0; i < count; i++) {
    const val = pixels[i];
    let gray: number;
    if (val <= low) {
      gray = 0;
    } else if (val >= high) {
      gray = 255;
    } else {
      gray = Math.round(((val - low) / safeWw) * 255);
    }
    if (effectiveInvert) gray = 255 - gray;
    const dst = i * 4;
    out[dst] = gray;
    out[dst + 1] = gray;
    out[dst + 2] = gray;
    out[dst + 3] = 255;
  }

  return out;
}
