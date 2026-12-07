import { inflateSync } from "fflate";
import type { PixelSpacing } from "./geometry";

export interface DicomMetadata {
  transferSyntaxUid: string;
  modality: string;
  studyDate: string;
  studyDescription: string;
  seriesDescription: string;
  seriesInstanceUid: string;
  seriesNumber: number | null;
  instanceNumber: number | null;
  sliceThickness: number | null;
  sliceLocation: number | null;
  imagePositionPatient: [number, number, number] | null;
  imageOrientationPatient: [number, number, number, number, number, number] | null;
  // Campos potencialmente identificadores — ocultos por padrão no HUD anonimizado
  patientName: string;
  patientId: string;
  patientBirthDate: string;
  patientSex: string;
  institutionName: string;
  // Parâmetros de imagem
  rows: number;
  columns: number;
  samplesPerPixel: 1 | 3;
  photometricInterpretation: string;
  bitsAllocated: number;
  bitsStored: number;
  highBit: number;
  pixelRepresentation: 0 | 1;
  planarConfiguration: 0 | 1;
  numberOfFrames: number;
  rescaleSlope: number;
  rescaleIntercept: number;
  defaultWindowCenter: number | null;
  defaultWindowWidth: number | null;
  pixelSpacing: PixelSpacing | null;
}

export interface DicomSlice {
  id: string;
  fileName: string;
  frameIndex: number;
  metadata: DicomMetadata;
  /** Pixels calibrados em float32 (HU / intensidade após RescaleSlope/Intercept) para monocromático, ou RGB uint8. */
  pixels: Float32Array | Uint8Array;
  minValue: number;
  maxValue: number;
  autoWindowCenter: number;
  autoWindowWidth: number;
  /** Se a imagem era JPEG encapsulado, guardamos o Blob/bytes para decodificação no browser se necessário. */
  encapsulatedImageBytes?: Uint8Array;
  encapsulatedMimeType?: string;
}

export interface HudDisplayInfo {
  patientLine: string;
  studyLine: string;
  modality: string;
  matrix: string;
  spacingLabel: string;
  sliceInfo: string;
  isAnonymized: boolean;
}

const EXPLICIT_LONG_VRS = new Set([
  "OB", "OD", "OF", "OL", "OV", "OW", "SQ", "SV", "UC", "UN", "UR", "UT", "UV",
]);

const IMPLICIT_VR_MAP: Record<string, string> = {
  "0008,0020": "DA",
  "0008,0060": "CS",
  "0008,0070": "LO",
  "0008,0080": "LO",
  "0008,1030": "LO",
  "0008,103E": "LO",
  "0010,0010": "PN",
  "0010,0020": "LO",
  "0010,0030": "DA",
  "0010,0040": "CS",
  "0018,0050": "DS",
  "0018,1164": "DS",
  "0020,000E": "UI",
  "0020,0011": "IS",
  "0020,0013": "IS",
  "0020,0032": "DS",
  "0020,0037": "DS",
  "0020,1041": "DS",
  "0028,0002": "US",
  "0028,0004": "CS",
  "0028,0006": "US",
  "0028,0008": "IS",
  "0028,0010": "US",
  "0028,0011": "US",
  "0028,0030": "DS",
  "0028,0100": "US",
  "0028,0101": "US",
  "0028,0102": "US",
  "0028,0103": "US",
  "0028,1050": "DS",
  "0028,1051": "DS",
  "0028,1052": "DS",
  "0028,1053": "DS",
  "7FE0,0010": "OW",
};

const TEXT_DECODER = new TextDecoder("utf-8", { fatal: false });

function tagKey(group: number, element: number): string {
  return `${group.toString(16).toUpperCase().padStart(4, "0")},${element
    .toString(16)
    .toUpperCase()
    .padStart(4, "0")}`;
}

function readAscii(bytes: Uint8Array, start: number, len: number): string {
  const slice = bytes.subarray(start, Math.min(bytes.length, start + len));
  return TEXT_DECODER.decode(slice).replace(/\0+$/g, "").trim();
}

function parseFirstFloat(val: string | undefined): number | null {
  if (!val) return null;
  const first = val.split("\\")[0]?.trim();
  if (!first) return null;
  const n = Number.parseFloat(first);
  return Number.isFinite(n) ? n : null;
}

function parseFloatList(val: string | undefined): number[] {
  if (!val) return [];
  return val
    .split("\\")
    .map((s) => Number.parseFloat(s.trim()))
    .filter((n) => Number.isFinite(n));
}

function parseIntValue(val: string | undefined): number | null {
  if (!val) return null;
  const n = Number.parseInt(val.split("\\")[0]?.trim() ?? "", 10);
  return Number.isFinite(n) ? n : null;
}

/** Verifica rapidamente se um buffer parece ser um arquivo DICOM Part 10 ou implícito. */
export function isLikelyDicomBuffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 132) return false;
  const bytes = new Uint8Array(buffer);
  if (
    bytes[128] === 0x44 &&
    bytes[129] === 0x49 &&
    bytes[130] === 0x43 &&
    bytes[131] === 0x4d
  ) {
    return true;
  }
  // Heurística para DICOM legado sem preâmbulo (começa direto em grupo 0x0002 ou 0x0008)
  const view = new DataView(buffer);
  const g = view.getUint16(0, true);
  const e = view.getUint16(2, true);
  return (g === 0x0002 || g === 0x0008) && e <= 0x0100;
}

/**
 * Decodifica DICOM RLE Lossless (`1.2.840.10008.1.2.5`) de um único frame.
 */
export function decodeDicomRleFrame(
  compressed: Uint8Array,
  pixelCount: number,
  bytesPerSample: number,
  samplesPerPixel: number,
): Uint8Array {
  if (compressed.length < 64) {
    throw new Error("Cabeçalho RLE DICOM inválido.");
  }
  const view = new DataView(compressed.buffer, compressed.byteOffset, compressed.byteLength);
  const numSegments = view.getUint32(0, true);
  const expectedSegments = bytesPerSample * samplesPerPixel;
  if (numSegments < expectedSegments || numSegments > 15) {
    throw new Error(`Número de segmentos RLE inesperado (${numSegments}).`);
  }

  const offsets: number[] = [];
  for (let i = 0; i < numSegments; i++) {
    offsets.push(view.getUint32(4 + i * 4, true));
  }

  const decodeSegment = (start: number, end: number): Uint8Array => {
    const out = new Uint8Array(pixelCount);
    let src = start;
    let dst = 0;
    while (src < end && dst < pixelCount) {
      const n = compressed[src++];
      if (n <= 127) {
        const count = n + 1;
        for (let k = 0; k < count && src < end && dst < pixelCount; k++) {
          out[dst++] = compressed[src++];
        }
      } else if (n >= 129) {
        const count = 257 - n;
        const val = src < end ? compressed[src++] : 0;
        for (let k = 0; k < count && dst < pixelCount; k++) {
          out[dst++] = val;
        }
      }
    }
    return out;
  };

  const segments: Uint8Array[] = [];
  for (let i = 0; i < expectedSegments; i++) {
    const start = offsets[i];
    const end = i + 1 < numSegments ? offsets[i + 1] : compressed.length;
    segments.push(decodeSegment(start, end));
  }

  const result = new Uint8Array(pixelCount * bytesPerSample * samplesPerPixel);
  if (bytesPerSample === 1 && samplesPerPixel === 1) {
    return segments[0];
  }

  if (bytesPerSample === 2 && samplesPerPixel === 1) {
    // RLE armazena MSB no segmento 0 e LSB no segmento 1 -> saída Little Endian
    const msb = segments[0];
    const lsb = segments[1];
    for (let i = 0; i < pixelCount; i++) {
      result[i * 2] = lsb[i];
      result[i * 2 + 1] = msb[i];
    }
    return result;
  }

  if (bytesPerSample === 1 && samplesPerPixel === 3) {
    const [r, g, b] = segments;
    for (let i = 0; i < pixelCount; i++) {
      result[i * 3] = r[i];
      result[i * 3 + 1] = g[i];
      result[i * 3 + 2] = b[i];
    }
    return result;
  }

  return segments[0];
}

function skipUndefinedLengthSequence(
  view: DataView,
  startOffset: number,
  littleEndian: boolean,
): number {
  let offset = startOffset;
  let depth = 1;
  const len = view.byteLength;
  while (offset + 8 <= len && depth > 0) {
    const g = view.getUint16(offset, littleEndian);
    const e = view.getUint16(offset + 2, littleEndian);
    if (g === 0xfffe) {
      const itemLen = view.getUint32(offset + 4, littleEndian);
      offset += 8;
      if (e === 0xe0dd) {
        depth--;
      } else if (e === 0xe000) {
        if (itemLen === 0xffffffff) {
          depth++;
        } else {
          offset += itemLen;
        }
      } else if (e === 0xe00d) {
        depth--;
      }
    } else {
      // Avança elemento interno dentro de item indefinido
      offset += 4;
      const b0 = view.getUint8(offset);
      const b1 = view.getUint8(offset + 1);
      const maybeVr = String.fromCharCode(b0, b1);
      const isValidVr = b0 >= 65 && b0 <= 90 && b1 >= 65 && b1 <= 90;
      if (isValidVr && EXPLICIT_LONG_VRS.has(maybeVr)) {
        const vLen = view.getUint32(offset + 4, littleEndian);
        offset += 8;
        if (vLen === 0xffffffff) {
          depth++;
        } else {
          offset += vLen;
        }
      } else if (isValidVr) {
        const vLen = view.getUint16(offset + 2, littleEndian);
        offset += 4 + vLen;
      } else {
        const vLen = view.getUint32(offset, littleEndian);
        offset += 4;
        if (vLen === 0xffffffff) {
          depth++;
        } else {
          offset += vLen;
        }
      }
    }
  }
  return offset;
}

function extractEncapsulatedFrames(
  bytes: Uint8Array,
  view: DataView,
  startOffset: number,
  littleEndian: boolean,
): Uint8Array[] {
  const frames: Uint8Array[] = [];
  let offset = startOffset;
  let isFirstItem = true; // Primeiro item é a Basic Offset Table (BOT)

  while (offset + 8 <= bytes.length) {
    const g = view.getUint16(offset, littleEndian);
    const e = view.getUint16(offset + 2, littleEndian);
    const itemLen = view.getUint32(offset + 4, littleEndian);
    offset += 8;

    if (g === 0xfffe && e === 0xe0dd) {
      break;
    }
    if (g === 0xfffe && e === 0xe000) {
      const chunk = bytes.subarray(offset, Math.min(bytes.length, offset + itemLen));
      offset += itemLen;
      if (isFirstItem) {
        isFirstItem = false;
        continue;
      }
      if (chunk.length > 0) frames.push(chunk);
    } else {
      break;
    }
  }
  return frames;
}

function detectEncapsulatedMime(frame: Uint8Array): string | null {
  if (frame.length >= 2 && frame[0] === 0xff && frame[1] === 0xd8) return "image/jpeg";
  if (
    frame.length >= 8 &&
    frame[0] === 0x89 &&
    frame[1] === 0x50 &&
    frame[2] === 0x4e &&
    frame[3] === 0x47
  ) {
    return "image/png";
  }
  return null;
}

/**
 * Faz parse 100% local de um arquivo DICOM a partir de `ArrayBuffer` (sem rede).
 * Suporta múltiplos frames (retorna 1 ou N `DicomSlice`).
 */
export function parseDicomBuffer(buffer: ArrayBuffer, fileName = "exame.dcm"): DicomSlice[] {
  let bytes = new Uint8Array(buffer);
  let view = new DataView(buffer);

  let offset = 0;
  const hasPart10Header =
    bytes.length >= 132 &&
    bytes[128] === 0x44 &&
    bytes[129] === 0x49 &&
    bytes[130] === 0x43 &&
    bytes[131] === 0x4d;

  if (hasPart10Header) {
    offset = 132;
  }

  let transferSyntaxUid = "1.2.840.10008.1.2.1"; // Explicit VR Little Endian default
  let implicitVr = !hasPart10Header;
  let littleEndian = true;

  const stringTags = new Map<string, string>();
  const numberTags = new Map<string, number>();

  let rawPixelData: Uint8Array | null = null;
  let encapsulatedFrames: Uint8Array[] = [];

  // Fase 1: Ler grupo 0002 (File Meta Information — sempre Explicit VR Little Endian)
  if (hasPart10Header) {
    while (offset + 8 <= bytes.length) {
      const group = view.getUint16(offset, true);
      if (group !== 0x0002) break;
      const element = view.getUint16(offset + 2, true);
      const vr = String.fromCharCode(bytes[offset + 4], bytes[offset + 5]);
      let valueLen: number;
      if (EXPLICIT_LONG_VRS.has(vr)) {
        valueLen = view.getUint32(offset + 8, true);
        offset += 12;
      } else {
        valueLen = view.getUint16(offset + 6, true);
        offset += 8;
      }
      const key = tagKey(group, element);
      if (key === "0002,0010") {
        transferSyntaxUid = readAscii(bytes, offset, valueLen);
      }
      offset += valueLen;
    }

    // Configura Transfer Syntax para o dataset principal
    if (transferSyntaxUid === "1.2.840.10008.1.2") {
      implicitVr = true;
      littleEndian = true;
    } else if (transferSyntaxUid === "1.2.840.10008.1.2.2") {
      implicitVr = false;
      littleEndian = false;
    } else if (transferSyntaxUid === "1.2.840.10008.1.2.1.99") {
      // Deflated Explicit VR Little Endian: infla o restante do stream
      const inflated = inflateSync(bytes.subarray(offset));
      bytes = inflated;
      view = new DataView(inflated.buffer, inflated.byteOffset, inflated.byteLength);
      offset = 0;
      implicitVr = false;
      littleEndian = true;
    } else {
      implicitVr = false;
      littleEndian = true;
    }
  } else if (offset + 8 <= bytes.length) {
    // Detecta se arquivo sem preâmbulo é Explicit ou Implicit VR
    const b0 = bytes[offset + 4];
    const b1 = bytes[offset + 5];
    const maybeVr = String.fromCharCode(b0, b1);
    const knownVrs = new Set([
      "AE", "AS", "AT", "CS", "DA", "DS", "DT", "FL", "FD", "IS", "LO", "LT",
      "OB", "OD", "OF", "OW", "PN", "SH", "SL", "SQ", "SS", "ST", "TM", "UI",
      "UL", "UN", "US", "UT",
    ]);
    implicitVr = !knownVrs.has(maybeVr);
  }

  // Fase 2: Ler dataset principal
  while (offset + 8 <= bytes.length) {
    const group = view.getUint16(offset, littleEndian);
    const element = view.getUint16(offset + 2, littleEndian);
    const key = tagKey(group, element);

    if (group === 0xfffe) {
      offset += 8;
      continue;
    }

    let vr: string;
    let valueLen: number;

    if (implicitVr) {
      vr = IMPLICIT_VR_MAP[key] ?? "UN";
      valueLen = view.getUint32(offset + 4, littleEndian);
      offset += 8;
    } else {
      vr = String.fromCharCode(bytes[offset + 4], bytes[offset + 5]);
      if (EXPLICIT_LONG_VRS.has(vr)) {
        if (offset + 12 > bytes.length) break;
        valueLen = view.getUint32(offset + 8, littleEndian);
        offset += 12;
      } else {
        valueLen = view.getUint16(offset + 6, littleEndian);
        offset += 8;
      }
    }

    // Sequência (SQ)
    if (vr === "SQ") {
      if (valueLen === 0xffffffff) {
        offset = skipUndefinedLengthSequence(view, offset, littleEndian);
      } else {
        offset += valueLen;
      }
      continue;
    }

    // PixelData (7FE0,0010)
    if (key === "7FE0,0010") {
      if (valueLen === 0xffffffff) {
        encapsulatedFrames = extractEncapsulatedFrames(bytes, view, offset, littleEndian);
      } else {
        rawPixelData = bytes.subarray(offset, Math.min(bytes.length, offset + valueLen));
      }
      break;
    }

    // Elemento de comprimento indefinido fora de PixelData
    if (valueLen === 0xffffffff) {
      offset = skipUndefinedLengthSequence(view, offset, littleEndian);
      continue;
    }

    if (offset + valueLen > bytes.length) break;

    if (vr === "US" && valueLen >= 2) {
      numberTags.set(key, view.getUint16(offset, littleEndian));
    } else if (vr === "SS" && valueLen >= 2) {
      numberTags.set(key, view.getInt16(offset, littleEndian));
    } else if (vr === "UL" && valueLen >= 4) {
      numberTags.set(key, view.getUint32(offset, littleEndian));
    } else if (vr === "SL" && valueLen >= 4) {
      numberTags.set(key, view.getInt32(offset, littleEndian));
    } else if (vr === "FL" && valueLen >= 4) {
      numberTags.set(key, view.getFloat32(offset, littleEndian));
    } else if (vr === "FD" && valueLen >= 8) {
      numberTags.set(key, view.getFloat64(offset, littleEndian));
    } else if (
      ["CS", "DA", "DS", "DT", "IS", "LO", "LT", "PN", "SH", "ST", "TM", "UI", "UT"].includes(vr)
    ) {
      stringTags.set(key, readAscii(bytes, offset, valueLen));
    }

    offset += valueLen;
  }

  const rows = numberTags.get("0028,0010") ?? 0;
  const columns = numberTags.get("0028,0011") ?? 0;
  if (rows <= 0 || columns <= 0) {
    throw new Error("Arquivo DICOM sem dimensões válidas (Rows/Columns).");
  }

  const samplesRaw = numberTags.get("0028,0002") ?? 1;
  const samplesPerPixel: 1 | 3 = samplesRaw === 3 ? 3 : 1;
  const bitsAllocated = numberTags.get("0028,0100") ?? 16;
  const bitsStored = numberTags.get("0028,0101") ?? bitsAllocated;
  const highBit = numberTags.get("0028,0102") ?? bitsStored - 1;
  const pixelRepresentation: 0 | 1 = (numberTags.get("0028,0103") ?? 0) === 1 ? 1 : 0;
  const planarConfiguration: 0 | 1 = (numberTags.get("0028,0006") ?? 0) === 1 ? 1 : 0;
  const photometricInterpretation = stringTags.get("0028,0004") || "MONOCHROME2";
  const numberOfFrames = Math.max(1, parseIntValue(stringTags.get("0028,0008")) ?? 1);

  const rescaleSlope = parseFirstFloat(stringTags.get("0028,1053")) ?? 1;
  const rescaleIntercept = parseFirstFloat(stringTags.get("0028,1052")) ?? 0;
  const defaultWindowCenter = parseFirstFloat(stringTags.get("0028,1050"));
  const defaultWindowWidth = parseFirstFloat(stringTags.get("0028,1051"));

  // Prioridade: PixelSpacing (0028,0030) -> ImagerPixelSpacing (0018,1164)
  let pixelSpacing: PixelSpacing | null = null;
  const ps = parseFloatList(stringTags.get("0028,0030"));
  const ips = parseFloatList(stringTags.get("0018,1164"));
  if (ps.length >= 2 && ps[0] > 0 && ps[1] > 0) {
    pixelSpacing = { rowMm: ps[0], colMm: ps[1], source: "PixelSpacing" };
  } else if (ips.length >= 2 && ips[0] > 0 && ips[1] > 0) {
    pixelSpacing = { rowMm: ips[0], colMm: ips[1], source: "ImagerPixelSpacing" };
  }

  const ippList = parseFloatList(stringTags.get("0020,0032"));
  const iopList = parseFloatList(stringTags.get("0020,0037"));

  const baseMetadata: DicomMetadata = {
    transferSyntaxUid,
    modality: stringTags.get("0008,0060") || "OT",
    studyDate: stringTags.get("0008,0020") || "",
    studyDescription: stringTags.get("0008,1030") || "",
    seriesDescription: stringTags.get("0008,103E") || "",
    seriesInstanceUid: stringTags.get("0020,000E") || "default-series",
    seriesNumber: parseIntValue(stringTags.get("0020,0011")),
    instanceNumber: parseIntValue(stringTags.get("0020,0013")),
    sliceThickness: parseFirstFloat(stringTags.get("0018,0050")),
    sliceLocation: parseFirstFloat(stringTags.get("0020,1041")),
    imagePositionPatient:
      ippList.length === 3 ? [ippList[0], ippList[1], ippList[2]] : null,
    imageOrientationPatient:
      iopList.length === 6
        ? [iopList[0], iopList[1], iopList[2], iopList[3], iopList[4], iopList[5]]
        : null,
    patientName: stringTags.get("0010,0010") || "",
    patientId: stringTags.get("0010,0020") || "",
    patientBirthDate: stringTags.get("0010,0030") || "",
    patientSex: stringTags.get("0010,0040") || "",
    institutionName: stringTags.get("0008,0080") || "",
    rows,
    columns,
    samplesPerPixel,
    photometricInterpretation,
    bitsAllocated,
    bitsStored,
    highBit,
    pixelRepresentation,
    planarConfiguration,
    numberOfFrames,
    rescaleSlope,
    rescaleIntercept,
    defaultWindowCenter,
    defaultWindowWidth,
    pixelSpacing,
  };

  const pixelCount = rows * columns;
  const bytesPerSample = bitsAllocated <= 8 ? 1 : 2;
  const frameByteLength = pixelCount * samplesPerPixel * bytesPerSample;

  // Caso 1: PixelData encapsulado (RLE Lossless ou JPEG/PNG embutido)
  if (!rawPixelData && encapsulatedFrames.length > 0) {
    if (transferSyntaxUid === "1.2.840.10008.1.2.5") {
      return encapsulatedFrames.map((frameBytes, frameIdx) => {
        const decoded = decodeDicomRleFrame(frameBytes, pixelCount, bytesPerSample, samplesPerPixel);
        return buildSliceFromUncompressedBytes({
          bytes: decoded,
          littleEndian: true,
          metadata: baseMetadata,
          fileName,
          frameIndex: frameIdx,
        });
      });
    }

    // JPEG / PNG encapsulado: devolve bytes para decodificação nativa no browser
    const mime = detectEncapsulatedMime(encapsulatedFrames[0]);
    if (mime) {
      return encapsulatedFrames.map((frameBytes, frameIdx) => ({
        id: `${fileName}#${frameIdx}`,
        fileName,
        frameIndex: frameIdx,
        metadata: baseMetadata,
        pixels: new Uint8Array(pixelCount * 3),
        minValue: 0,
        maxValue: 255,
        autoWindowCenter: 128,
        autoWindowWidth: 256,
        encapsulatedImageBytes: frameBytes,
        encapsulatedMimeType: mime,
      }));
    }

    throw new Error(
      `Compressão DICOM não suportada localmente (Transfer Syntax ${transferSyntaxUid}). Converta para uncompressed/RLE/JPEG Baseline ou abra como imagem.`,
    );
  }

  if (!rawPixelData) {
    throw new Error("Tag PixelData (7FE0,0010) não encontrada.");
  }

  // Caso 2: PixelData descomprimido (1 ou N frames)
  const slices: DicomSlice[] = [];
  const totalFrames = Math.max(
    1,
    Math.min(numberOfFrames, Math.floor(rawPixelData.length / frameByteLength) || 1),
  );

  for (let f = 0; f < totalFrames; f++) {
    const start = f * frameByteLength;
    const frameSlice = rawPixelData.subarray(start, Math.min(rawPixelData.length, start + frameByteLength));
    slices.push(
      buildSliceFromUncompressedBytes({
        bytes: frameSlice,
        littleEndian,
        metadata: baseMetadata,
        fileName,
        frameIndex: f,
      }),
    );
  }

  return slices;
}

function buildSliceFromUncompressedBytes(params: {
  bytes: Uint8Array;
  littleEndian: boolean;
  metadata: DicomMetadata;
  fileName: string;
  frameIndex: number;
}): DicomSlice {
  const { bytes, littleEndian, metadata, fileName, frameIndex } = params;
  const pixelCount = metadata.rows * metadata.columns;

  if (metadata.samplesPerPixel === 3) {
    const rgb = new Uint8Array(pixelCount * 3);
    if (metadata.planarConfiguration === 1) {
      for (let i = 0; i < pixelCount; i++) {
        rgb[i * 3] = bytes[i] ?? 0;
        rgb[i * 3 + 1] = bytes[pixelCount + i] ?? 0;
        rgb[i * 3 + 2] = bytes[pixelCount * 2 + i] ?? 0;
      }
    } else {
      rgb.set(bytes.subarray(0, Math.min(bytes.length, rgb.length)));
    }
    return {
      id: `${fileName}#${frameIndex}`,
      fileName,
      frameIndex,
      metadata,
      pixels: rgb,
      minValue: 0,
      maxValue: 255,
      autoWindowCenter: metadata.defaultWindowCenter ?? 128,
      autoWindowWidth: metadata.defaultWindowWidth ?? 256,
    };
  }

  const pixels = new Float32Array(pixelCount);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const bitsAllocated = metadata.bitsAllocated;
  const bitsStored = Math.min(bitsAllocated, metadata.bitsStored);
  const shiftRight = Math.max(0, metadata.highBit + 1 - bitsStored);
  const mask = bitsStored >= 32 ? 0xffffffff : (1 << bitsStored) - 1;
  const signBit = 1 << (bitsStored - 1);
  const slope = metadata.rescaleSlope;
  const intercept = metadata.rescaleIntercept;

  let minValue = Number.POSITIVE_INFINITY;
  let maxValue = Number.NEGATIVE_INFINITY;

  if (bitsAllocated <= 8) {
    for (let i = 0; i < pixelCount && i < bytes.length; i++) {
      let raw = (bytes[i] >> shiftRight) & mask;
      if (metadata.pixelRepresentation === 1 && (raw & signBit) !== 0) {
        raw = raw - (1 << bitsStored);
      }
      const val = raw * slope + intercept;
      pixels[i] = val;
      if (val < minValue) minValue = val;
      if (val > maxValue) maxValue = val;
    }
  } else {
    for (let i = 0; i < pixelCount && i * 2 + 1 < bytes.length; i++) {
      const u16 = view.getUint16(i * 2, littleEndian);
      let raw = (u16 >> shiftRight) & mask;
      if (metadata.pixelRepresentation === 1 && (raw & signBit) !== 0) {
        raw = raw - (1 << bitsStored);
      }
      const val = raw * slope + intercept;
      pixels[i] = val;
      if (val < minValue) minValue = val;
      if (val > maxValue) maxValue = val;
    }
  }

  if (!Number.isFinite(minValue) || !Number.isFinite(maxValue)) {
    minValue = 0;
    maxValue = 255;
  }

  const computedWidth = Math.max(1, maxValue - minValue);
  const computedCenter = (maxValue + minValue) / 2;

  return {
    id: `${fileName}#${frameIndex}`,
    fileName,
    frameIndex,
    metadata,
    pixels,
    minValue,
    maxValue,
    autoWindowCenter: metadata.defaultWindowCenter ?? Math.round(computedCenter),
    autoWindowWidth:
      metadata.defaultWindowWidth && metadata.defaultWindowWidth > 0
        ? metadata.defaultWindowWidth
        : Math.round(computedWidth),
  };
}

/**
 * Ordena cortes de uma série multi-corte de TC/RM pela projeção espacial em
 * `ImagePositionPatient` ao longo do vetor normal de `ImageOrientationPatient`,
 * com fallback para `SliceLocation`, `InstanceNumber`, `frameIndex` e nome do arquivo.
 */
export function sortDicomSlices(slices: DicomSlice[]): DicomSlice[] {
  if (slices.length <= 1) return [...slices];

  const firstIop = slices.find((s) => s.metadata.imageOrientationPatient)?.metadata
    .imageOrientationPatient;

  let normal: [number, number, number] | null = null;
  if (firstIop) {
    const [rx, ry, rz, cx, cy, cz] = firstIop;
    normal = [
      ry * cz - rz * cy,
      rz * cx - rx * cz,
      rx * cy - ry * cx,
    ];
  }

  const projectionOf = (s: DicomSlice): number | null => {
    const ipp = s.metadata.imagePositionPatient;
    if (ipp && normal) {
      return ipp[0] * normal[0] + ipp[1] * normal[1] + ipp[2] * normal[2];
    }
    if (s.metadata.sliceLocation !== null) return s.metadata.sliceLocation;
    return null;
  };

  return [...slices].sort((a, b) => {
    const pa = projectionOf(a);
    const pb = projectionOf(b);
    if (pa !== null && pb !== null && Math.abs(pa - pb) > 1e-4) {
      return pa - pb;
    }
    if (
      a.metadata.instanceNumber !== null &&
      b.metadata.instanceNumber !== null &&
      a.metadata.instanceNumber !== b.metadata.instanceNumber
    ) {
      return a.metadata.instanceNumber - b.metadata.instanceNumber;
    }
    if (a.frameIndex !== b.frameIndex) return a.frameIndex - b.frameIndex;
    return a.fileName.localeCompare(b.fileName, undefined, { numeric: true });
  });
}

/**
 * Monta os textos do HUD respeitando o modo anonimizado (ativo por padrão).
 * Quando `anonymized = true`, nenhum nome, ID, data de nascimento ou instituição do
 * paciente é exposto na tela.
 */
export function buildHudDisplayInfo(params: {
  slice: DicomSlice;
  sliceIndex: number;
  totalSlices: number;
  effectiveSpacing: PixelSpacing | null;
  anonymized: boolean;
}): HudDisplayInfo {
  const { slice, sliceIndex, totalSlices, effectiveSpacing, anonymized } = params;
  const m = slice.metadata;

  const patientLine = anonymized
    ? "PACIENTE ANONIMIZADO"
    : [
        m.patientName.replace(/\^+/g, " ").trim() || "Sem nome",
        m.patientId ? `ID ${m.patientId}` : "",
        m.patientSex || "",
      ]
        .filter(Boolean)
        .join(" · ");

  // Descrição de estudo/série fica de fora no modo anonimizado: o texto livre
  // do cabeçalho às vezes traz o nome do paciente. Datas e instituição também.
  const studyLine = anonymized
    ? `Exame local${m.modality ? ` · ${m.modality}` : ""}`
    : [m.studyDescription, m.seriesDescription, m.studyDate, m.institutionName]
        .filter(Boolean)
        .join(" · ") || "Estudo local";

  const spacingLabel = effectiveSpacing
    ? `${effectiveSpacing.colMm.toFixed(2)} × ${effectiveSpacing.rowMm.toFixed(2)} mm/px (${effectiveSpacing.source})`
    : "Sem PixelSpacing (calibrar manualmente)";

  const locParts = [`Corte ${sliceIndex + 1}/${totalSlices}`];
  if (m.sliceLocation !== null) locParts.push(`Z ${m.sliceLocation.toFixed(1)} mm`);
  if (m.sliceThickness !== null) locParts.push(`Esp. ${m.sliceThickness.toFixed(1)} mm`);

  return {
    patientLine,
    studyLine,
    modality: m.modality || "IMG",
    matrix: `${m.columns} × ${m.rows}`,
    spacingLabel,
    sliceInfo: locParts.join(" · "),
    isAnonymized: anonymized,
  };
}
