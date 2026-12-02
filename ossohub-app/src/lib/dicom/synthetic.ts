/**
 * Gerador de arquivos DICOM Part 10 sintéticos em memória (Explicit VR Little Endian).
 * Usado nos testes unitários e no modo "Fantoma TC sintético (demo local)" do visualizador.
 */

export interface SyntheticDicomOptions {
  rows?: number;
  columns?: number;
  modality?: string;
  patientName?: string;
  patientId?: string;
  seriesInstanceUid?: string;
  seriesDescription?: string;
  instanceNumber?: number;
  sliceLocation?: number;
  sliceThickness?: number;
  imagePositionPatient?: [number, number, number];
  imageOrientationPatient?: [number, number, number, number, number, number];
  pixelSpacing?: [number, number];
  imagerPixelSpacing?: [number, number];
  rescaleSlope?: number;
  rescaleIntercept?: number;
  windowCenter?: number;
  windowWidth?: number;
  pixelRepresentation?: 0 | 1;
  photometricInterpretation?: "MONOCHROME2" | "MONOCHROME1";
  pixelGenerator?: (x: number, y: number, cols: number, rows: number) => number;
}

const ENCODER = new TextEncoder();

function padEven(bytes: Uint8Array, padByte: number): Uint8Array {
  if (bytes.length % 2 === 0) return bytes;
  const out = new Uint8Array(bytes.length + 1);
  out.set(bytes);
  out[bytes.length] = padByte;
  return out;
}

function encodeTag(group: number, element: number, vr: string, data: Uint8Array): Uint8Array {
  const longVr = ["OB", "OW", "SQ", "UN", "UT"].includes(vr);
  const headerLen = longVr ? 12 : 8;
  const out = new Uint8Array(headerLen + data.length);
  const view = new DataView(out.buffer);
  view.setUint16(0, group, true);
  view.setUint16(2, element, true);
  out[4] = vr.charCodeAt(0);
  out[5] = vr.charCodeAt(1);
  if (longVr) {
    view.setUint16(6, 0, true);
    view.setUint32(8, data.length, true);
  } else {
    view.setUint16(6, data.length, true);
  }
  out.set(data, headerLen);
  return out;
}

function encodeStringTag(group: number, element: number, vr: string, value: string): Uint8Array {
  const padByte = vr === "UI" ? 0x00 : 0x20;
  return encodeTag(group, element, vr, padEven(ENCODER.encode(value), padByte));
}

function encodeUint16Tag(group: number, element: number, value: number): Uint8Array {
  const buf = new Uint8Array(2);
  new DataView(buf.buffer).setUint16(0, value, true);
  return encodeTag(group, element, "US", buf);
}

function concatChunks(chunks: Uint8Array[]): ArrayBuffer {
  const total = chunks.reduce((acc, c) => acc + c.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out.buffer;
}

export function createSyntheticDicomBuffer(opts: SyntheticDicomOptions = {}): ArrayBuffer {
  const rows = opts.rows ?? 128;
  const columns = opts.columns ?? 128;
  const rescaleSlope = opts.rescaleSlope ?? 1;
  const rescaleIntercept = opts.rescaleIntercept ?? -1024;
  const pixelRepresentation = opts.pixelRepresentation ?? 0;

  const preamble = new Uint8Array(132);
  preamble[128] = 0x44; // D
  preamble[129] = 0x49; // I
  preamble[130] = 0x43; // C
  preamble[131] = 0x4d; // M

  const metaChunks: Uint8Array[] = [
    encodeStringTag(0x0002, 0x0010, "UI", "1.2.840.10008.1.2.1"),
  ];

  const datasetChunks: Uint8Array[] = [
    encodeStringTag(0x0008, 0x0020, "DA", "20261202"),
    encodeStringTag(0x0008, 0x0060, "CS", opts.modality ?? "CT"),
    encodeStringTag(0x0008, 0x1030, "LO", "Fantoma Ortopedico Local"),
    encodeStringTag(0x0008, 0x103e, "LO", opts.seriesDescription ?? "TC Axial Osso"),
    encodeStringTag(0x0010, 0x0010, "PN", opts.patientName ?? "FANTOMA^DEMO"),
    encodeStringTag(0x0010, 0x0020, "LO", opts.patientId ?? "DEMO-001"),
    encodeStringTag(0x0010, 0x0040, "CS", "O"),
  ];

  if (opts.sliceThickness !== undefined) {
    datasetChunks.push(encodeStringTag(0x0018, 0x0050, "DS", String(opts.sliceThickness)));
  }
  if (opts.imagerPixelSpacing) {
    datasetChunks.push(
      encodeStringTag(
        0x0018,
        0x1164,
        "DS",
        `${opts.imagerPixelSpacing[0]}\\${opts.imagerPixelSpacing[1]}`,
      ),
    );
  }

  datasetChunks.push(
    encodeStringTag(0x0020, 0x000e, "UI", opts.seriesInstanceUid ?? "1.2.826.0.1.3680043.9.9999.1"),
    encodeStringTag(0x0020, 0x0011, "IS", "1"),
    encodeStringTag(0x0020, 0x0013, "IS", String(opts.instanceNumber ?? 1)),
  );

  if (opts.imagePositionPatient) {
    datasetChunks.push(
      encodeStringTag(0x0020, 0x0032, "DS", opts.imagePositionPatient.join("\\")),
    );
  }
  if (opts.imageOrientationPatient) {
    datasetChunks.push(
      encodeStringTag(0x0020, 0x0037, "DS", opts.imageOrientationPatient.join("\\")),
    );
  }
  if (opts.sliceLocation !== undefined) {
    datasetChunks.push(encodeStringTag(0x0020, 0x1041, "DS", String(opts.sliceLocation)));
  }

  datasetChunks.push(
    encodeUint16Tag(0x0028, 0x0002, 1), // SamplesPerPixel
    encodeStringTag(0x0028, 0x0004, "CS", opts.photometricInterpretation ?? "MONOCHROME2"),
    encodeUint16Tag(0x0028, 0x0010, rows),
    encodeUint16Tag(0x0028, 0x0011, columns),
  );

  if (opts.pixelSpacing) {
    datasetChunks.push(
      encodeStringTag(0x0028, 0x0030, "DS", `${opts.pixelSpacing[0]}\\${opts.pixelSpacing[1]}`),
    );
  }

  datasetChunks.push(
    encodeUint16Tag(0x0028, 0x0100, 16), // BitsAllocated
    encodeUint16Tag(0x0028, 0x0101, 16), // BitsStored
    encodeUint16Tag(0x0028, 0x0102, 15), // HighBit
    encodeUint16Tag(0x0028, 0x0103, pixelRepresentation),
  );

  if (opts.windowCenter !== undefined) {
    datasetChunks.push(encodeStringTag(0x0028, 0x1050, "DS", String(opts.windowCenter)));
  }
  if (opts.windowWidth !== undefined) {
    datasetChunks.push(encodeStringTag(0x0028, 0x1051, "DS", String(opts.windowWidth)));
  }

  datasetChunks.push(
    encodeStringTag(0x0028, 0x1052, "DS", String(rescaleIntercept)),
    encodeStringTag(0x0028, 0x1053, "DS", String(rescaleSlope)),
  );

  // Pixel data (16-bit)
  const pixelBytes = new Uint8Array(rows * columns * 2);
  const pixelView = new DataView(pixelBytes.buffer);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const idx = y * columns + x;
      let hu: number;
      if (opts.pixelGenerator) {
        hu = opts.pixelGenerator(x, y, columns, rows);
      } else {
        // Fantoma anatômico simplificado (ar -1000, partes moles +45, cortical +900, medular +120)
        const dx = x - columns / 2;
        const dy = y - rows / 2;
        const r = Math.hypot(dx, dy);
        if (r > columns * 0.43) {
          hu = -1000; // ar
        } else if (r > columns * 0.22) {
          hu = 45; // partes moles
        } else if (r > columns * 0.14) {
          hu = 950; // cortical óssea
        } else {
          hu = 110; // canal medular
        }
      }
      const raw = Math.round((hu - rescaleIntercept) / rescaleSlope);
      if (pixelRepresentation === 1) {
        pixelView.setInt16(idx * 2, Math.max(-32768, Math.min(32767, raw)), true);
      } else {
        pixelView.setUint16(idx * 2, Math.max(0, Math.min(65535, raw)), true);
      }
    }
  }

  datasetChunks.push(encodeTag(0x7fe0, 0x0010, "OW", pixelBytes));

  return concatChunks([preamble, ...metaChunks, ...datasetChunks]);
}

/** Gera uma série axial sintética de TC (12 cortes) em memória para demonstração local. */
export function createSyntheticCtSeries(sliceCount = 12): { fileName: string; buffer: ArrayBuffer }[] {
  const out: { fileName: string; buffer: ArrayBuffer }[] = [];
  for (let i = 0; i < sliceCount; i++) {
    const z = i * 2.5;
    const t = i / Math.max(1, sliceCount - 1);
    const buffer = createSyntheticDicomBuffer({
      rows: 256,
      columns: 256,
      modality: "CT",
      seriesDescription: "TC Joelho/Diáfise Sintética (Demo Local)",
      instanceNumber: i + 1,
      sliceLocation: z,
      sliceThickness: 2.5,
      imagePositionPatient: [0, 0, z],
      imageOrientationPatient: [1, 0, 0, 0, 1, 0],
      pixelSpacing: [0.5, 0.5],
      windowCenter: 400,
      windowWidth: 2000,
      pixelGenerator: (x, y, cols, rows) => {
        const cx = cols / 2;
        const cy = rows / 2;
        const distBody = Math.hypot((x - cx) * 0.9, (y - cy) * 1.05);
        if (distBody > 108) return -1000; // ar

        // Osso principal (fêmur/tíbia) variando diâmetro ao longo de Z
        const boneX = cx - 10 + Math.sin(t * Math.PI) * 6;
        const boneY = cy + 6;
        const boneOuter = 34 + Math.sin(t * Math.PI) * 14;
        const boneInner = boneOuter * 0.56;
        const dBone = Math.hypot(x - boneX, y - boneY);

        // Osso secundário (fíbula)
        const fibX = cx + 52;
        const fibY = cy + 28;
        const dFib = Math.hypot(x - fibX, y - fibY);

        if (dBone <= boneInner) return 140; // trabecular/medular
        if (dBone <= boneOuter) {
          // Linha de fratura simulada nos cortes centrais
          if (i >= 4 && i <= 8 && Math.abs(x - boneX - (y - boneY) * 0.35) < 1.8) {
            return -50;
          }
          return 1150; // cortical
        }
        if (dFib <= 11) return dFib <= 5 ? 120 : 1020;

        // Gordura subcutânea vs músculo
        if (distBody > 90) return -95;
        return 50;
      },
    });
    out.push({
      fileName: `CT_DEMO_${String(i + 1).padStart(3, "0")}.dcm`,
      buffer,
    });
  }
  return out;
}
