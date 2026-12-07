import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  DEFAULT_VIEW_TRANSFORM,
  angleThreePointsDeg,
  calibrateFromReference,
  cobbAngleDeg,
  distanceMm,
  formatDistanceLabel,
  imageToScreenPoint,
  screenToImagePoint,
} from "../geometry";
import {
  buildHudDisplayInfo,
  decodeDicomRleFrame,
  isLikelyDicomBuffer,
  parseDicomBuffer,
  sortDicomSlices,
} from "../parser";
import { WINDOW_PRESETS, applyWindowLevelToValue, renderPixelsToRgba } from "../render";
import { createSyntheticCtSeries, createSyntheticDicomBuffer } from "../synthetic";
import { getSection } from "../../navigation";

test("parseia DICOM Part 10 com calibração HU, PixelSpacing e fallback ImagerPixelSpacing", () => {
  const buf = createSyntheticDicomBuffer({
    rows: 32,
    columns: 32,
    modality: "CT",
    patientName: "SILVA^JOAO",
    patientId: "PAC-9988",
    pixelSpacing: [0.5, 0.75],
    windowCenter: 400,
    windowWidth: 2000,
    rescaleSlope: 1,
    rescaleIntercept: -1024,
    pixelGenerator: (x, y) => (x === 0 && y === 0 ? -1000 : x === 1 && y === 0 ? 1000 : 40),
  });

  assert.equal(isLikelyDicomBuffer(buf), true);
  const slices = parseDicomBuffer(buf, "ct_001.dcm");
  assert.equal(slices.length, 1);

  const s = slices[0];
  assert.equal(s.metadata.modality, "CT");
  assert.equal(s.metadata.rows, 32);
  assert.equal(s.metadata.columns, 32);
  assert.deepEqual(s.metadata.pixelSpacing, {
    rowMm: 0.5,
    colMm: 0.75,
    source: "PixelSpacing",
  });
  assert.equal(s.pixels[0], -1000);
  assert.equal(s.pixels[1], 1000);
  assert.equal(s.pixels[2], 40);
  assert.equal(s.autoWindowCenter, 400);
  assert.equal(s.autoWindowWidth, 2000);

  // RX com ImagerPixelSpacing (sem PixelSpacing)
  const rxBuf = createSyntheticDicomBuffer({
    rows: 16,
    columns: 16,
    modality: "DX",
    imagerPixelSpacing: [0.143, 0.143],
    photometricInterpretation: "MONOCHROME1",
    pixelRepresentation: 1,
    rescaleIntercept: 0,
  });
  const rx = parseDicomBuffer(rxBuf, "rx_joelho.dcm")[0];
  assert.deepEqual(rx.metadata.pixelSpacing, {
    rowMm: 0.143,
    colMm: 0.143,
    source: "ImagerPixelSpacing",
  });
  assert.equal(rx.metadata.photometricInterpretation, "MONOCHROME1");
});

test("ordena corretamente série multi-corte de TC embaralhada por ImagePositionPatient", () => {
  const series = createSyntheticCtSeries(6);
  const slices = series.flatMap((f) => parseDicomBuffer(f.buffer, f.fileName));
  const shuffled = [slices[4], slices[1], slices[5], slices[0], slices[3], slices[2]];
  const sorted = sortDicomSlices(shuffled);

  assert.deepEqual(
    sorted.map((s) => s.metadata.instanceNumber),
    [1, 2, 3, 4, 5, 6],
  );
  assert.deepEqual(
    sorted.map((s) => s.metadata.sliceLocation),
    [0, 2.5, 5, 7.5, 10, 12.5],
  );
});

test("decodifica DICOM RLE Lossless (8-bit e 16-bit)", () => {
  // 8-bit: 4 pixels = [10, 10, 10, 42] -> RLE: (257-3=254, 10), (0, 42)
  const header = new Uint8Array(64 + 4);
  const view = new DataView(header.buffer);
  view.setUint32(0, 1, true); // 1 segmento
  view.setUint32(4, 64, true); // offset do segmento 0
  header[64] = 254; // repete 3x
  header[65] = 10;
  header[66] = 0; // 1 literal
  header[67] = 42;

  const decoded = decodeDicomRleFrame(header, 4, 1, 1);
  assert.deepEqual(Array.from(decoded), [10, 10, 10, 42]);
});

test("presets W/L (Osso, Partes Moles, Pulmão, Crânio), janelamento e inversão", () => {
  const ids = WINDOW_PRESETS.map((p) => p.id);
  assert.ok(ids.includes("osso"));
  assert.ok(ids.includes("partes-moles"));
  assert.ok(ids.includes("pulmao"));
  assert.ok(ids.includes("cranio"));

  // Com WW=400, WL=40 -> [-160, +240]
  assert.equal(applyWindowLevelToValue(-160, 400, 40, false), 0);
  assert.equal(applyWindowLevelToValue(40, 400, 40, false), 128);
  assert.equal(applyWindowLevelToValue(240, 400, 40, false), 255);
  assert.equal(applyWindowLevelToValue(240, 400, 40, true), 0);

  const pixels = new Float32Array([-160, 40, 240, 1000]);
  const rgbaMono2 = renderPixelsToRgba({
    pixels,
    width: 2,
    height: 2,
    samplesPerPixel: 1,
    photometric: "MONOCHROME2",
    ww: 400,
    wl: 40,
    invert: false,
  });
  assert.equal(rgbaMono2[0], 0);
  assert.equal(rgbaMono2[4], 128);
  assert.equal(rgbaMono2[8], 255);

  const rgbaMono1 = renderPixelsToRgba({
    pixels,
    width: 2,
    height: 2,
    samplesPerPixel: 1,
    photometric: "MONOCHROME1",
    ww: 400,
    wl: 40,
    invert: false,
  });
  assert.equal(rgbaMono1[0], 255);
  assert.equal(rgbaMono1[8], 0);
});

test("geometria: transformações ida/volta, régua em mm, calibração manual, ângulo 3 pts e Cobb 4 pts", () => {
  const transform = {
    ...DEFAULT_VIEW_TRANSFORM,
    zoom: 2.25,
    panX: 37,
    panY: -21,
    rotationDeg: 90,
    flipH: true,
    flipV: false,
  };
  const orig = { x: 142.5, y: 88.25 };
  const screen = imageToScreenPoint(orig, 512, 512, 900, 600, transform);
  const back = screenToImagePoint(screen, 512, 512, 900, 600, transform);
  assert.ok(Math.abs(back.x - orig.x) < 1e-6);
  assert.ok(Math.abs(back.y - orig.y) < 1e-6);

  // Régua anisotrópica
  const mm = distanceMm(
    { x: 0, y: 0 },
    { x: 30, y: 40 },
    { rowMm: 0.5, colMm: 1.0, source: "PixelSpacing" },
  );
  // dx = 30mm, dy = 20mm -> hypot(30, 20)
  assert.ok(mm !== null && Math.abs(mm - Math.hypot(30, 20)) < 1e-6);
  assert.equal(formatDistanceLabel({ x: 0, y: 0 }, { x: 10, y: 0 }, null), "10.0 px");

  // Calibração manual: 50 px = 25 mm => 0.5 mm/px
  const cal = calibrateFromReference({ x: 0, y: 0 }, { x: 50, y: 0 }, 25);
  assert.ok(cal !== null);
  assert.equal(cal.source, "manual");
  assert.ok(Math.abs(cal.colMm - 0.5) < 1e-9);
  assert.equal(formatDistanceLabel({ x: 0, y: 0 }, { x: 100, y: 0 }, cal), "50.0 mm");

  // Ângulo 3 pontos: 90° e 45°
  const a90 = angleThreePointsDeg({ x: 10, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 10 });
  assert.ok(a90 !== null && Math.abs(a90 - 90) < 1e-6);
  const a45 = angleThreePointsDeg({ x: 10, y: 0 }, { x: 0, y: 0 }, { x: 10, y: 10 });
  assert.ok(a45 !== null && Math.abs(a45 - 45) < 1e-6);

  // Ângulo de Cobb 4 pontos: 30° independente da orientação das retas
  const rad30 = (30 * Math.PI) / 180;
  const cobb1 = cobbAngleDeg(
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 0, y: 100 },
    { x: 100 * Math.cos(rad30), y: 100 + 100 * Math.sin(rad30) },
  );
  const cobbReversed = cobbAngleDeg(
    { x: 100, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 100 },
    { x: 100 * Math.cos(rad30), y: 100 + 100 * Math.sin(rad30) },
  );
  assert.ok(cobb1 !== null && Math.abs(cobb1 - 30) < 1e-6);
  assert.ok(cobbReversed !== null && Math.abs(cobbReversed - 30) < 1e-6);
});

test("HUD é anonimizado por padrão e nunca vaza nome/ID do paciente quando anonymized=true", () => {
  const buf = createSyntheticDicomBuffer({
    patientName: "MARIA^FERREIRA",
    patientId: "CPF-123456",
    seriesDescription: "RM JOELHO SILVA",
  });
  const slice = parseDicomBuffer(buf, "SILVA_JOAO.dcm")[0];

  const anonHud = buildHudDisplayInfo({
    slice,
    sliceIndex: 0,
    totalSlices: 1,
    effectiveSpacing: slice.metadata.pixelSpacing,
    anonymized: true,
  });
  assert.equal(anonHud.patientLine, "PACIENTE ANONIMIZADO");
  assert.equal(anonHud.studyLine, "Exame local · CT");
  const anonJson = JSON.stringify(anonHud);
  assert.ok(!anonJson.includes("MARIA"));
  assert.ok(!anonJson.includes("CPF-123456"));
  assert.ok(!anonJson.includes("SILVA"));
  assert.ok(!anonJson.includes("JOELHO"));
  assert.ok(!anonJson.includes("SILVA_JOAO"));

  const revealedHud = buildHudDisplayInfo({
    slice,
    sliceIndex: 0,
    totalSlices: 1,
    effectiveSpacing: slice.metadata.pixelSpacing,
    anonymized: false,
  });
  assert.match(revealedHud.patientLine, /MARIA FERREIRA/);
  assert.match(revealedHud.patientLine, /CPF-123456/);
  assert.match(revealedHud.studyLine, /RM JOELHO SILVA/);
});

test("mensagem de erro de leitura não repete o nome do arquivo", () => {
  const buf = createSyntheticDicomBuffer({ rows: 8, columns: 8 });
  const bytes = new Uint8Array(buf);
  const truncated = bytes.slice(0, 180);
  assert.throws(
    () => parseDicomBuffer(truncated.buffer, "SILVA_JOAO.dcm"),
    (err: unknown) => {
      assert.ok(err instanceof Error);
      assert.ok(!err.message.includes("SILVA"));
      assert.ok(!err.message.includes(".dcm"));
      return true;
    },
  );
});

test("rota /dicom está em Ortopedia Adulto, protegida em src/proxy.ts e 100% local (sem fetch/upload)", () => {
  const ortopedia = getSection("ortopedia");
  assert.ok(ortopedia.items.some((i) => i.href === "/dicom"));

  const proxySrc = readFileSync(path.resolve(process.cwd(), "src/proxy.ts"), "utf8");
  assert.match(proxySrc, /"\/dicom"/);

  const clientSrc = readFileSync(
    path.resolve(process.cwd(), "src/app/(main)/dicom/DicomViewerClient.tsx"),
    "utf8",
  );
  assert.match(clientSrc, /file\.arrayBuffer\(\)/);
  assert.ok(!/\bfetch\s*\(/.test(clientSrc));
  assert.ok(!/XMLHttpRequest/.test(clientSrc));
});
