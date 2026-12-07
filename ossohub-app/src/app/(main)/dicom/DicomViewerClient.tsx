"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Contrast,
  Eye,
  EyeOff,
  FileImage,
  FlipHorizontal2,
  FlipVertical2,
  FolderOpen,
  Hand,
  Layers,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Ruler,
  Scale,
  Scan,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Triangle,
  Upload,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_VIEW_TRANSFORM,
  angleThreePointsDeg,
  calibrateFromReference,
  cobbAngleDeg,
  computeFitScale,
  distancePixels,
  formatDistanceLabel,
  imageToScreenPoint,
  screenToImagePoint,
  type PixelSpacing,
  type Point2D,
  type ViewTransform,
} from "@/lib/dicom/geometry";
import {
  buildHudDisplayInfo,
  isLikelyDicomBuffer,
  parseDicomBuffer,
  sortDicomSlices,
  type DicomSlice,
} from "@/lib/dicom/parser";
import { WINDOW_PRESETS, renderPixelsToRgba, type WindowPreset } from "@/lib/dicom/render";
import { createSyntheticCtSeries } from "@/lib/dicom/synthetic";

type ActiveTool = "wl" | "pan" | "zoom" | "ruler" | "angle" | "cobb" | "calibrate";

interface Measurement {
  id: string;
  sliceId: string;
  kind: "ruler" | "angle" | "cobb";
  points: Point2D[];
}

interface PendingCalibration {
  a: Point2D;
  b: Point2D;
}

const IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|bmp|gif)$/i;

async function decodeBrowserImageToSlice(file: File): Promise<DicomSlice> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D indisponível.");
  ctx.drawImage(bitmap, 0, 0);
  const imgData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
  bitmap.close();

  const count = imgData.width * imgData.height;
  const rgb = new Uint8Array(count * 3);
  for (let i = 0; i < count; i++) {
    rgb[i * 3] = imgData.data[i * 4];
    rgb[i * 3 + 1] = imgData.data[i * 4 + 1];
    rgb[i * 3 + 2] = imgData.data[i * 4 + 2];
  }

  return {
    id: `${file.name}#0`,
    fileName: file.name,
    frameIndex: 0,
    metadata: {
      transferSyntaxUid: "browser-image",
      modality: "IMG",
      studyDate: "",
      studyDescription: "Imagem local",
      seriesDescription: file.name,
      seriesInstanceUid: "browser-images",
      seriesNumber: 1,
      instanceNumber: 1,
      sliceThickness: null,
      sliceLocation: null,
      imagePositionPatient: null,
      imageOrientationPatient: null,
      patientName: "",
      patientId: "",
      patientBirthDate: "",
      patientSex: "",
      institutionName: "",
      rows: imgData.height,
      columns: imgData.width,
      samplesPerPixel: 3,
      photometricInterpretation: "RGB",
      bitsAllocated: 8,
      bitsStored: 8,
      highBit: 7,
      pixelRepresentation: 0,
      planarConfiguration: 0,
      numberOfFrames: 1,
      rescaleSlope: 1,
      rescaleIntercept: 0,
      defaultWindowCenter: 128,
      defaultWindowWidth: 256,
      pixelSpacing: null,
    },
    pixels: rgb,
    minValue: 0,
    maxValue: 255,
    autoWindowCenter: 128,
    autoWindowWidth: 256,
  };
}

async function hydrateEncapsulatedSlice(slice: DicomSlice): Promise<DicomSlice> {
  if (!slice.encapsulatedImageBytes || !slice.encapsulatedMimeType) return slice;
  const copy = new Uint8Array(slice.encapsulatedImageBytes.byteLength);
  copy.set(slice.encapsulatedImageBytes);
  const blob = new Blob([copy], { type: slice.encapsulatedMimeType });
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D indisponível.");
  ctx.drawImage(bitmap, 0, 0);
  const imgData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
  bitmap.close();

  const count = imgData.width * imgData.height;
  const rgb = new Uint8Array(count * 3);
  for (let i = 0; i < count; i++) {
    rgb[i * 3] = imgData.data[i * 4];
    rgb[i * 3 + 1] = imgData.data[i * 4 + 1];
    rgb[i * 3 + 2] = imgData.data[i * 4 + 2];
  }

  return {
    ...slice,
    metadata: {
      ...slice.metadata,
      rows: imgData.height,
      columns: imgData.width,
      samplesPerPixel: 3,
      photometricInterpretation: "RGB",
    },
    pixels: rgb,
    minValue: 0,
    maxValue: 255,
    autoWindowCenter: 128,
    autoWindowWidth: 256,
    encapsulatedImageBytes: undefined,
  };
}

async function collectFilesFromDataTransfer(dataTransfer: DataTransfer): Promise<File[]> {
  const files: File[] = [];
  const items = Array.from(dataTransfer.items ?? []);

  type WebkitEntry = {
    isFile: boolean;
    isDirectory: boolean;
    file?: (cb: (f: File) => void) => void;
    createReader?: () => { readEntries: (cb: (entries: WebkitEntry[]) => void) => void };
  };

  async function walk(entry: WebkitEntry): Promise<void> {
    if (entry.isFile && entry.file) {
      const f = await new Promise<File>((resolve) => entry.file!(resolve));
      files.push(f);
    } else if (entry.isDirectory && entry.createReader) {
      const reader = entry.createReader();
      let batch: WebkitEntry[] = [];
      do {
        batch = await new Promise<WebkitEntry[]>((resolve) => reader.readEntries(resolve));
        for (const child of batch) {
          await walk(child);
        }
      } while (batch.length > 0);
    }
  }

  let usedEntries = false;
  for (const item of items) {
    const withEntry = item as DataTransferItem & { webkitGetAsEntry?: () => WebkitEntry | null };
    const entry = withEntry.webkitGetAsEntry?.();
    if (entry) {
      usedEntries = true;
      await walk(entry);
    }
  }

  if (!usedEntries) {
    files.push(...Array.from(dataTransfer.files));
  }
  return files;
}

export function DicomViewerClient() {
  const [seriesMap, setSeriesMap] = useState<Record<string, DicomSlice[]>>({});
  const [activeSeriesUid, setActiveSeriesUid] = useState<string>("");
  const [sliceIndex, setSliceIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  // Janela, inversão, transformações
  const [ww, setWw] = useState<number>(2000);
  const [wl, setWl] = useState<number>(400);
  const [activePreset, setActivePreset] = useState<WindowPreset["id"]>("auto");
  const [invert, setInvert] = useState<boolean>(false);
  const [transform, setTransform] = useState<ViewTransform>(DEFAULT_VIEW_TRANSFORM);

  // Privacidade / HUD anonimizado por padrão
  const [anonymized, setAnonymized] = useState<boolean>(true);

  // Cine
  const [cinePlaying, setCinePlaying] = useState<boolean>(false);
  const [cineFps, setCineFps] = useState<number>(10);

  // Ferramenta ativa e medições
  const [tool, setTool] = useState<ActiveTool>("wl");
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [draftPoints, setDraftPoints] = useState<Point2D[]>([]);
  // O clique seguinte pode chegar antes do re-render. A ref guarda os pontos já marcados.
  const draftRef = useRef<Point2D[]>([]);
  function setDraft(pts: Point2D[]) {
    draftRef.current = pts;
    setDraftPoints(pts);
  }
  const [hoverImagePt, setHoverImagePt] = useState<Point2D | null>(null);
  const [manualSpacing, setManualSpacing] = useState<PixelSpacing | null>(null);
  const [pendingCalibration, setPendingCalibration] = useState<PendingCalibration | null>(null);
  const [calibrationMmInput, setCalibrationMmInput] = useState<string>("25");

  // Drag state
  const dragRef = useRef<{
    mode: "wl" | "pan" | "zoom";
    startX: number;
    startY: number;
    startWw: number;
    startWl: number;
    startPanX: number;
    startPanY: number;
    startZoom: number;
  } | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const rgbaBufRef = useRef<Uint8ClampedArray | null>(null);
  const [canvasSize, setCanvasSize] = useState<{ w: number; h: number }>({ w: 800, h: 560 });
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

  const seriesEntries = useMemo(() => Object.entries(seriesMap), [seriesMap]);
  const slices = useMemo(
    () => (activeSeriesUid ? seriesMap[activeSeriesUid] ?? [] : []),
    [seriesMap, activeSeriesUid],
  );
  const currentSlice = slices[sliceIndex] ?? null;

  const effectiveSpacing: PixelSpacing | null = useMemo(() => {
    if (manualSpacing) return manualSpacing;
    return currentSlice?.metadata.pixelSpacing ?? null;
  }, [manualSpacing, currentSlice]);

  const currentMeasurements = useMemo(
    () => (currentSlice ? measurements.filter((m) => m.sliceId === currentSlice.id) : []),
    [measurements, currentSlice],
  );

  // Observa tamanho do viewport para renderização nítida
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setCanvasSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    update();
    const obs = new ResizeObserver(update);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Cine loop
  useEffect(() => {
    if (!cinePlaying || slices.length <= 1) return;
    const interval = window.setInterval(() => {
      setSliceIndex((prev) => (prev + 1) % slices.length);
    }, Math.max(25, Math.round(1000 / cineFps)));
    return () => window.clearInterval(interval);
  }, [cinePlaying, cineFps, slices.length]);

  // Navegação por teclado (setas para cortes de TC e Esc para cancelar desenho)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "Escape") {
        setDraft([]);
        setPendingCalibration(null);
      } else if ((e.key === "ArrowDown" || e.key === "ArrowRight") && slices.length > 1) {
        e.preventDefault();
        setSliceIndex((i) => Math.min(slices.length - 1, i + 1));
      } else if ((e.key === "ArrowUp" || e.key === "ArrowLeft") && slices.length > 1) {
        e.preventDefault();
        setSliceIndex((i) => Math.max(0, i - 1));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slices.length]);

  // Carregamento local de arquivos (zero upload ao servidor)
  const loadLocalFiles = useCallback(async (rawFiles: File[]) => {
    if (!rawFiles.length) return;
    setLoading(true);
    setCinePlaying(false);
    setDraft([]);
    setPendingCalibration(null);

    try {
      const grouped = new Map<string, DicomSlice[]>();
      let skipped = 0;
      let firstError: string | null = null;

      for (const file of rawFiles) {
        if (file.name.startsWith(".") || file.size < 16) continue;
        try {
          if (IMAGE_EXTENSIONS.test(file.name) || file.type.startsWith("image/")) {
            const imgSlice = await decodeBrowserImageToSlice(file);
            const list = grouped.get(imgSlice.metadata.seriesInstanceUid) ?? [];
            list.push(imgSlice);
            grouped.set(imgSlice.metadata.seriesInstanceUid, list);
          } else {
            const buffer = await file.arrayBuffer();
            if (!isLikelyDicomBuffer(buffer)) {
              skipped++;
              continue;
            }
            const parsed = parseDicomBuffer(buffer, file.name);
            for (const sl of parsed) {
              const ready = sl.encapsulatedImageBytes
                ? await hydrateEncapsulatedSlice(sl)
                : sl;
              const uid = ready.metadata.seriesInstanceUid || "default-series";
              const list = grouped.get(uid) ?? [];
              list.push(ready);
              grouped.set(uid, list);
            }
          }
        } catch (err) {
          skipped++;
          if (!firstError && err instanceof Error) {
            // O nome do arquivo às vezes é o nome do paciente. Não vai para o toast.
            firstError = err.message.replace(/"[^"\n]+"/g, "o arquivo").slice(0, 220);
          }
        }
      }

      if (grouped.size === 0) {
        toast.error(
          firstError ??
            "Nenhum arquivo DICOM (.dcm/.dicom) ou imagem compatível foi encontrado na seleção.",
        );
        return;
      }

      const sortedRecord: Record<string, DicomSlice[]> = {};
      let bestUid = "";
      let bestCount = -1;
      grouped.forEach((list, uid) => {
        const sorted = sortDicomSlices(list);
        sortedRecord[uid] = sorted;
        if (sorted.length > bestCount) {
          bestCount = sorted.length;
          bestUid = uid;
        }
      });

      const firstSlice = sortedRecord[bestUid][0];
      setSeriesMap(sortedRecord);
      setActiveSeriesUid(bestUid);
      setSliceIndex(0);
      setWw(firstSlice.autoWindowWidth);
      setWl(firstSlice.autoWindowCenter);
      setActivePreset("auto");
      setInvert(false);
      setTransform(DEFAULT_VIEW_TRANSFORM);
      setMeasurements([]);
      setManualSpacing(null);
      setAnonymized(true);

      const totalLoaded = Object.values(sortedRecord).reduce((a, b) => a + b.length, 0);
      toast.success(
        `${totalLoaded} imagem(ns) carregada(s) localmente (${grouped.size} série${grouped.size > 1 ? "s" : ""})${skipped ? ` · ${skipped} ignorado(s)` : ""}.`,
      );
    } finally {
      setLoading(false);
    }
  }, []);

  function loadSyntheticDemo() {
    const demoFiles = createSyntheticCtSeries(16);
    const parsed: DicomSlice[] = [];
    for (const item of demoFiles) {
      parsed.push(...parseDicomBuffer(item.buffer, item.fileName));
    }
    const sorted = sortDicomSlices(parsed);
    const uid = sorted[0].metadata.seriesInstanceUid;
    setSeriesMap({ [uid]: sorted });
    setActiveSeriesUid(uid);
    setSliceIndex(Math.floor(sorted.length / 2));
    setWw(sorted[0].autoWindowWidth);
    setWl(sorted[0].autoWindowCenter);
    setActivePreset("osso");
    setInvert(false);
    setTransform(DEFAULT_VIEW_TRANSFORM);
    setMeasurements([]);
    setDraft([]);
    setManualSpacing(null);
    setCinePlaying(false);
    setAnonymized(true);
    toast.success("Série TC sintética (16 cortes, 0,5 mm/px) carregada em memória local.");
  }

  function applyPreset(preset: WindowPreset) {
    setActivePreset(preset.id);
    if (preset.ww !== null && preset.wl !== null) {
      setWw(preset.ww);
      setWl(preset.wl);
    } else if (currentSlice) {
      setWw(currentSlice.autoWindowWidth);
      setWl(currentSlice.autoWindowCenter);
    }
  }

  function resetView() {
    setTransform(DEFAULT_VIEW_TRANSFORM);
    setInvert(false);
    if (currentSlice) {
      setWw(currentSlice.autoWindowWidth);
      setWl(currentSlice.autoWindowCenter);
      setActivePreset("auto");
    }
  }

  // Renderização no Canvas (pixels + transformações + medições)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(canvasSize.w * dpr));
    canvas.height = Math.max(1, Math.round(canvasSize.h * dpr));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#02060D";
    ctx.fillRect(0, 0, canvasSize.w, canvasSize.h);

    if (!currentSlice) return;

    const imgW = currentSlice.metadata.columns;
    const imgH = currentSlice.metadata.rows;

    // 1. Prepara imagem offscreen com W/L + inversão
    if (!offscreenCanvasRef.current) {
      offscreenCanvasRef.current = document.createElement("canvas");
    }
    const off = offscreenCanvasRef.current;
    if (off.width !== imgW || off.height !== imgH) {
      off.width = imgW;
      off.height = imgH;
    }
    const offCtx = off.getContext("2d");
    if (!offCtx) return;

    const rgba = renderPixelsToRgba({
      pixels: currentSlice.pixels,
      width: imgW,
      height: imgH,
      samplesPerPixel: currentSlice.metadata.samplesPerPixel,
      photometric: currentSlice.metadata.photometricInterpretation,
      ww,
      wl,
      invert,
      output: rgbaBufRef.current ?? undefined,
    });
    rgbaBufRef.current = rgba;

    const imgData = offCtx.createImageData(imgW, imgH);
    imgData.data.set(rgba);
    offCtx.putImageData(imgData, 0, 0);

    // 2. Desenha imagem transformada no canvas principal
    const fitScale = computeFitScale(imgW, imgH, canvasSize.w, canvasSize.h, transform.rotationDeg);
    const scale = fitScale * transform.zoom;

    ctx.save();
    ctx.translate(canvasSize.w / 2 + transform.panX, canvasSize.h / 2 + transform.panY);
    ctx.rotate((transform.rotationDeg * Math.PI) / 180);
    ctx.scale(transform.flipH ? -scale : scale, transform.flipV ? -scale : scale);
    ctx.imageSmoothingEnabled = scale < 3;
    ctx.drawImage(off, -imgW / 2, -imgH / 2);
    ctx.restore();

    // 3. Desenha medições concluídas e em andamento (em coordenadas de tela)
    const toScreen = (pt: Point2D) =>
      imageToScreenPoint(pt, imgW, imgH, canvasSize.w, canvasSize.h, transform);

    const drawDot = (pt: Point2D, color: string) => {
      const s = toScreen(pt);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#02060D";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const drawLabel = (pt: Point2D, text: string, color: string) => {
      ctx.save();
      ctx.font = "600 12px var(--font-mono), ui-monospace, monospace";
      const metrics = ctx.measureText(text);
      const padX = 7;
      const boxW = metrics.width + padX * 2;
      const boxH = 22;
      const x = pt.x + 8;
      const y = pt.y - 12;
      ctx.fillStyle = "rgba(5, 10, 20, 0.88)";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y - boxH + 5, boxW, boxH, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fillText(text, x + padX, y);
      ctx.restore();
    };

    const renderMeasurement = (
      kind: "ruler" | "angle" | "cobb" | "calibrate",
      pts: Point2D[],
      isDraft: boolean,
    ) => {
      if (pts.length === 0) return;
      const colors: Record<typeof kind, string> = {
        ruler: "#38D5E0",
        angle: "#6EE7B7",
        cobb: "#FBBF24",
        calibrate: "#F472B6",
      };
      const color = colors[kind];
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      if (isDraft) ctx.setLineDash([5, 4]);

      if (kind === "ruler" || kind === "calibrate") {
        if (pts.length >= 2) {
          const s0 = toScreen(pts[0]);
          const s1 = toScreen(pts[1]);
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.stroke();
          ctx.setLineDash([]);
          const mid = { x: (s0.x + s1.x) / 2, y: (s0.y + s1.y) / 2 };
          const text =
            kind === "calibrate"
              ? `Ref: ${distancePixels(pts[0], pts[1]).toFixed(1)} px`
              : formatDistanceLabel(pts[0], pts[1], effectiveSpacing);
          drawLabel(mid, text, color);
        }
        pts.forEach((p) => drawDot(p, color));
      } else if (kind === "angle") {
        if (pts.length >= 2) {
          const s0 = toScreen(pts[0]);
          const s1 = toScreen(pts[1]);
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          if (pts.length >= 3) {
            const s2 = toScreen(pts[2]);
            ctx.lineTo(s2.x, s2.y);
          }
          ctx.stroke();
          ctx.setLineDash([]);
          if (pts.length >= 3) {
            const deg = angleThreePointsDeg(pts[0], pts[1], pts[2], effectiveSpacing);
            if (deg !== null) {
              drawLabel(s1, `${deg.toFixed(1)}°`, color);
            }
          }
        }
        pts.forEach((p) => drawDot(p, color));
      } else if (kind === "cobb") {
        if (pts.length >= 2) {
          const a = toScreen(pts[0]);
          const b = toScreen(pts[1]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (pts.length >= 4) {
          const c = toScreen(pts[2]);
          const d = toScreen(pts[3]);
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(d.x, d.y);
          ctx.stroke();

          // Guias perpendiculares tracejadas (visual clássico de Cobb)
          const mid1 = { x: (toScreen(pts[0]).x + toScreen(pts[1]).x) / 2, y: (toScreen(pts[0]).y + toScreen(pts[1]).y) / 2 };
          const mid2 = { x: (c.x + d.x) / 2, y: (c.y + d.y) / 2 };
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.moveTo(mid1.x, mid1.y);
          ctx.lineTo(mid2.x, mid2.y);
          ctx.stroke();
          ctx.restore();

          ctx.setLineDash([]);
          const deg = cobbAngleDeg(pts[0], pts[1], pts[2], pts[3], effectiveSpacing);
          if (deg !== null) {
            const center = { x: (mid1.x + mid2.x) / 2, y: (mid1.y + mid2.y) / 2 };
            drawLabel(center, `Cobb ${deg.toFixed(1)}°`, color);
          }
        }
        pts.forEach((p) => drawDot(p, color));
      }
      ctx.restore();
    };

    currentMeasurements.forEach((m) => renderMeasurement(m.kind, m.points, false));

    if (
      (tool === "ruler" || tool === "angle" || tool === "cobb" || tool === "calibrate") &&
      draftPoints.length > 0
    ) {
      const previewPts = hoverImagePt ? [...draftPoints, hoverImagePt] : draftPoints;
      renderMeasurement(tool, previewPts, true);
    }

    if (pendingCalibration) {
      renderMeasurement("calibrate", [pendingCalibration.a, pendingCalibration.b], true);
    }
  }, [
    currentSlice,
    canvasSize,
    ww,
    wl,
    invert,
    transform,
    currentMeasurements,
    tool,
    draftPoints,
    hoverImagePt,
    effectiveSpacing,
    pendingCalibration,
  ]);

  function getCanvasCoords(e: React.PointerEvent<HTMLCanvasElement>): Point2D {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!currentSlice) return;
    const screenPt = getCanvasCoords(e);

    // Botão do meio ou botão direito: Pan rápido
    if (e.button === 1 || e.button === 2) {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = {
        mode: "pan",
        startX: screenPt.x,
        startY: screenPt.y,
        startWw: ww,
        startWl: wl,
        startPanX: transform.panX,
        startPanY: transform.panY,
        startZoom: transform.zoom,
      };
      return;
    }

    if (tool === "wl" || tool === "pan" || tool === "zoom") {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = {
        mode: tool,
        startX: screenPt.x,
        startY: screenPt.y,
        startWw: ww,
        startWl: wl,
        startPanX: transform.panX,
        startPanY: transform.panY,
        startZoom: transform.zoom,
      };
      return;
    }

    // Ferramentas de medição (clique a clique)
    const imgPt = screenToImagePoint(
      screenPt,
      currentSlice.metadata.columns,
      currentSlice.metadata.rows,
      canvasSize.w,
      canvasSize.h,
      transform,
    );

    const nextPts = [...draftRef.current, imgPt];
    const targetCount =
      tool === "ruler" || tool === "calibrate" ? 2 : tool === "angle" ? 3 : 4;

    if (nextPts.length >= targetCount) {
      if (tool === "calibrate") {
        setPendingCalibration({ a: nextPts[0], b: nextPts[1] });
        setDraft([]);
      } else {
        const newM: Measurement = {
          id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          sliceId: currentSlice.id,
          kind: tool,
          points: nextPts.slice(0, targetCount),
        };
        setMeasurements((prev) => [...prev, newM]);
        setDraft([]);
      }
    } else {
      setDraft(nextPts);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!currentSlice) return;
    const screenPt = getCanvasCoords(e);

    if (dragRef.current) {
      const dx = screenPt.x - dragRef.current.startX;
      const dy = screenPt.y - dragRef.current.startY;
      if (dragRef.current.mode === "wl") {
        const sensitivity = Math.max(1, Math.round((currentSlice.maxValue - currentSlice.minValue) / 400));
        const nextWw = Math.max(1, Math.round(dragRef.current.startWw + dx * sensitivity));
        const nextWl = Math.round(dragRef.current.startWl - dy * sensitivity);
        setWw(nextWw);
        setWl(nextWl);
        setActivePreset("auto");
      } else if (dragRef.current.mode === "pan") {
        setTransform((prev) => ({
          ...prev,
          panX: dragRef.current!.startPanX + dx,
          panY: dragRef.current!.startPanY + dy,
        }));
      } else if (dragRef.current.mode === "zoom") {
        const factor = Math.pow(1.006, -dy);
        const nextZoom = Math.max(0.25, Math.min(8, dragRef.current.startZoom * factor));
        setTransform((prev) => ({ ...prev, zoom: nextZoom }));
      }
      return;
    }

    if (draftPoints.length > 0) {
      setHoverImagePt(
        screenToImagePoint(
          screenPt,
          currentSlice.metadata.columns,
          currentSlice.metadata.rows,
          canvasSize.w,
          canvasSize.h,
          transform,
        ),
      );
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (dragRef.current) {
      dragRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  }

  function handleWheel(e: React.WheelEvent<HTMLCanvasElement>) {
    if (!currentSlice) return;
    e.preventDefault();
    if (e.ctrlKey || e.metaKey || slices.length <= 1) {
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      setTransform((prev) => ({
        ...prev,
        zoom: Math.max(0.25, Math.min(8, prev.zoom * factor)),
      }));
    } else {
      const dir = e.deltaY > 0 ? 1 : -1;
      setSliceIndex((prev) => Math.max(0, Math.min(slices.length - 1, prev + dir)));
    }
  }

  function confirmManualCalibration() {
    if (!pendingCalibration) return;
    const mm = Number.parseFloat(calibrationMmInput.replace(",", "."));
    const calibrated = calibrateFromReference(pendingCalibration.a, pendingCalibration.b, mm);
    if (!calibrated) {
      toast.error("Informe um comprimento válido em mm (> 0).");
      return;
    }
    setManualSpacing(calibrated);
    setPendingCalibration(null);
    setTool("ruler");
    toast.success(`Calibração aplicada: ${calibrated.colMm.toFixed(3)} mm/px.`);
  }

  const hud = useMemo(() => {
    if (!currentSlice) return null;
    return buildHudDisplayInfo({
      slice: currentSlice,
      sliceIndex,
      totalSlices: slices.length,
      effectiveSpacing,
      anonymized,
    });
  }, [currentSlice, sliceIndex, slices.length, effectiveSpacing, anonymized]);

  const toolHint: Record<ActiveTool, string> = {
    wl: "Arraste horizontalmente (WW) e verticalmente (WL) para ajustar janela",
    pan: "Arraste para mover a imagem",
    zoom: "Arraste para cima/baixo ou use Ctrl + Scroll para zoom",
    ruler: "Clique em 2 pontos para medir distância",
    angle: "Clique em 3 pontos: ramo 1 → vértice → ramo 2",
    cobb: "Clique em 4 pontos: reta superior (2 cliques) + reta inferior (2 cliques)",
    calibrate: "Clique em 2 pontos sobre um marcador de tamanho conhecido (mm)",
  };

  return (
    <div className="px-1 sm:px-2 lg:px-6 py-5 sm:py-7 max-w-[1440px]">
      {/* Cabeçalho compacto */}
      <header className="mb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span className="oh-marker bg-[#38D5E0]/15 text-[#7FE7EE]">DICOM</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" /> 100% local no navegador · zero envio ao servidor
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">Visualizador DICOM (RX &amp; TC)</h1>
          <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-[#A3B1C6]">
            <Link href="/mensuracao" className="font-semibold text-[#7FE7EE] hover:underline">
              Consultar ângulos e índices da mensuração radiográfica
            </Link>
            <span className="mt-0.5 block text-[12px] text-[#8C9AB0]">
              A imagem não é enviada. Ao abrir a mensuração, o exame sai da memória deste aparelho.
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".dcm,.dicom,application/dicom,image/png,image/jpeg,image/webp,image/bmp,*/*"
            className="sr-only"
            onChange={(e) => {
              if (e.target.files) void loadLocalFiles(Array.from(e.target.files));
              e.target.value = "";
            }}
          />
          <input
            ref={folderInputRef}
            type="file"
            multiple
            {...({ webkitdirectory: "", directory: "" } as Record<string, string>)}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files) void loadLocalFiles(Array.from(e.target.files));
              e.target.value = "";
            }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#38D5E0]/35 bg-[#38D5E0]/10 px-3.5 py-2 text-xs font-semibold text-[#7FE7EE] hover:bg-[#38D5E0]/20"
          >
            <FileImage className="h-4 w-4" /> Abrir arquivo(s)
          </button>
          <button
            type="button"
            onClick={() => folderInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/[0.1]"
          >
            <FolderOpen className="h-4 w-4" /> Abrir pasta (série TC)
          </button>
          <button
            type="button"
            onClick={loadSyntheticDemo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#A3B1C6] hover:text-white hover:bg-white/[0.08]"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Fantoma TC local
          </button>
        </div>
      </header>

      {/* Barra de ferramentas principal */}
      <div className="ossohub-card mb-4 p-2.5 flex flex-wrap items-center gap-1.5">
        {(
          [
            { id: "wl", label: "W/L", icon: Contrast },
            { id: "pan", label: "Pan", icon: Hand },
            { id: "zoom", label: "Zoom", icon: ZoomIn },
            { id: "ruler", label: "Régua", icon: Ruler },
            { id: "angle", label: "Ângulo (3 pts)", icon: Triangle },
            { id: "cobb", label: "Cobb (4 pts)", icon: Scan },
            { id: "calibrate", label: "Calibrar mm", icon: Scale },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setTool(id);
              setDraft([]);
              setPendingCalibration(null);
            }}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
              tool === id
                ? "bg-[#38D5E0]/20 text-[#7FE7EE] border border-[#38D5E0]/45"
                : "text-[#C9D3E1] border border-transparent hover:bg-white/[0.06] hover:text-white",
            )}
          >
            <Icon className="h-3.5 w-3.5" /> {label}
          </button>
        ))}

        <div className="h-5 w-px bg-white/10 mx-1 hidden sm:block" />

        <button
          type="button"
          onClick={() => setInvert((v) => !v)}
          className={cn(
            "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium border",
            invert
              ? "border-[#38D5E0]/40 bg-[#38D5E0]/15 text-[#7FE7EE]"
              : "border-transparent text-[#C9D3E1] hover:bg-white/[0.06]",
          )}
          title="Inverter escala de cinza"
        >
          Inverter
        </button>
        <button
          type="button"
          onClick={() =>
            setTransform((p) => ({ ...p, rotationDeg: (p.rotationDeg + 270) % 360 }))
          }
          className="rounded-lg p-1.5 text-[#C9D3E1] hover:bg-white/[0.06] hover:text-white"
          title="Girar -90°"
          aria-label="Girar -90 graus"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() =>
            setTransform((p) => ({ ...p, rotationDeg: (p.rotationDeg + 90) % 360 }))
          }
          className="rounded-lg p-1.5 text-[#C9D3E1] hover:bg-white/[0.06] hover:text-white"
          title="Girar +90°"
          aria-label="Girar +90 graus"
        >
          <RotateCw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setTransform((p) => ({ ...p, flipH: !p.flipH }))}
          className={cn(
            "rounded-lg p-1.5",
            transform.flipH
              ? "bg-[#38D5E0]/15 text-[#7FE7EE]"
              : "text-[#C9D3E1] hover:bg-white/[0.06]",
          )}
          title="Espelhar horizontalmente"
          aria-label="Espelhar horizontalmente"
        >
          <FlipHorizontal2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setTransform((p) => ({ ...p, flipV: !p.flipV }))}
          className={cn(
            "rounded-lg p-1.5",
            transform.flipV
              ? "bg-[#38D5E0]/15 text-[#7FE7EE]"
              : "text-[#C9D3E1] hover:bg-white/[0.06]",
          )}
          title="Espelhar verticalmente"
          aria-label="Espelhar verticalmente"
        >
          <FlipVertical2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setTransform((p) => ({ ...p, zoom: Math.min(8, p.zoom * 1.2) }))}
          className="rounded-lg p-1.5 text-[#C9D3E1] hover:bg-white/[0.06]"
          title="Aumentar zoom"
          aria-label="Aumentar zoom"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setTransform((p) => ({ ...p, zoom: Math.max(0.25, p.zoom / 1.2) }))}
          className="rounded-lg p-1.5 text-[#C9D3E1] hover:bg-white/[0.06]"
          title="Reduzir zoom"
          aria-label="Reduzir zoom"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={resetView}
          className="rounded-lg px-2.5 py-1.5 text-xs text-[#A3B1C6] hover:bg-white/[0.06] hover:text-white"
        >
          Resetar
        </button>

        <div className="ml-auto">
          <button
            type="button"
            onClick={() => setAnonymized((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold",
              anonymized
                ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                : "border-amber-400/40 bg-amber-500/15 text-amber-200",
            )}
          >
            {anonymized ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {anonymized ? "HUD Anonimizado" : "Identificação Visível"}
          </button>
        </div>
      </div>

      {/* Área principal: Canvas + Painel lateral de controles */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_310px] gap-4">
        {/* Viewport do Negatoscópio */}
        <div
          ref={viewportRef}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFiles(true);
          }}
          onDragLeave={() => setIsDraggingFiles(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingFiles(false);
            void collectFilesFromDataTransfer(e.dataTransfer).then(loadLocalFiles);
          }}
          className={cn(
            "relative h-[min(62dvh,760px)] min-h-[16rem] sm:min-h-[440px] rounded-2xl border overflow-hidden select-none bg-[#02060D]",
            isDraggingFiles ? "border-[#38D5E0] ring-2 ring-[#38D5E0]/30" : "border-[var(--line)]",
          )}
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onContextMenu={(e) => e.preventDefault()}
            onWheel={handleWheel}
            className={cn(
              "block w-full h-full touch-none",
              tool === "pan"
                ? "cursor-grab active:cursor-grabbing"
                : tool === "wl" || tool === "zoom"
                  ? "cursor-ns-resize"
                  : "cursor-crosshair",
            )}
          />

          {/* Estado vazio (Dropzone) */}
          {!currentSlice && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-[#38D5E0]/30 bg-[#38D5E0]/10 text-[#7FE7EE]">
                <Upload className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-semibold text-white">
                {loading ? "Lendo arquivos localmente..." : "Arraste arquivos DICOM, pasta de TC ou imagem RX"}
              </h2>
              <p className="mt-1.5 max-w-md text-xs text-[#A3B1C6] leading-relaxed">
                Suporta <code>.dcm</code> / <code>.dicom</code> (RX e séries multi-corte de TC),
                pastas completas e imagens comuns (PNG/JPEG/WebP). Todo o processamento ocorre na
                memória do navegador via <code>File.arrayBuffer()</code>.
              </p>
            </div>
          )}

          {/* HUD sobreposto (anonimizado por padrão) */}
          {hud && (
            <>
              <div className="pointer-events-none absolute top-3 left-3 space-y-0.5 text-[11px] oh-mono text-[#E6EBF2] drop-shadow">
                <p
                  className={cn(
                    "font-bold",
                    hud.isAnonymized ? "text-emerald-300" : "text-amber-300",
                  )}
                >
                  {hud.patientLine}
                </p>
                <p className="text-[#C9D3E1]">{hud.studyLine}</p>
                <p className="text-[#7FE7EE]">{hud.sliceInfo}</p>
              </div>

              <div className="pointer-events-none absolute top-3 right-3 text-right space-y-0.5 text-[11px] oh-mono text-[#C9D3E1] drop-shadow">
                <p className="text-white font-semibold">
                  {hud.modality} · {hud.matrix}
                </p>
                <p className="text-[#A3B1C6]">{hud.spacingLabel}</p>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-3 space-y-0.5 text-[11px] oh-mono text-[#C9D3E1] drop-shadow">
                <p>
                  W: <span className="text-[#7FE7EE] font-semibold">{Math.round(ww)}</span> · L:{" "}
                  <span className="text-[#7FE7EE] font-semibold">{Math.round(wl)}</span>
                  {invert ? " · INV" : ""}
                  {transform.rotationDeg ? ` · ${transform.rotationDeg}°` : ""}
                  {transform.flipH ? " · FLIP-H" : ""}
                  {transform.flipV ? " · FLIP-V" : ""}
                </p>
                <p className="text-[10.5px] text-[#A3B1C6]">{toolHint[tool]}</p>
              </div>

              <div className="pointer-events-none absolute bottom-3 right-3 text-right text-[11px] oh-mono text-[#C9D3E1] drop-shadow">
                Zoom: <span className="text-white font-semibold">{Math.round(transform.zoom * 100)}%</span>
              </div>
            </>
          )}

          {/* Diálogo inline de calibração manual */}
          {pendingCalibration && (
            <div className="absolute inset-x-4 bottom-12 mx-auto max-w-md rounded-2xl border border-pink-400/40 bg-[#08111F]/95 p-4 shadow-2xl">
              <p className="text-xs font-semibold text-white mb-2">
                Calibração manual (segmento medido:{" "}
                {distancePixels(pendingCalibration.a, pendingCalibration.b).toFixed(1)} px)
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  className="ossohub-input !py-1.5 text-xs"
                  value={calibrationMmInput}
                  onChange={(e) => setCalibrationMmInput(e.target.value)}
                  placeholder="Comprimento real em mm (ex: 25)"
                />
                <span className="text-xs text-[#A3B1C6] shrink-0">mm</span>
                <button
                  type="button"
                  onClick={confirmManualCalibration}
                  className="btn-teal !py-1.5 !px-3 !text-xs shrink-0"
                >
                  Aplicar
                </button>
                <button
                  type="button"
                  onClick={() => setPendingCalibration(null)}
                  className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-[#A3B1C6] hover:text-white"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Painel lateral: Janela/Nível, Séries & Cine, Medições */}
        <aside className="space-y-4">
          {/* Janelamento W/L & Presets */}
          <section className="ossohub-card p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7FE7EE]">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Janelamento (W / L)
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {WINDOW_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={cn(
                    "rounded-lg border px-2.5 py-1.5 text-xs font-medium text-left transition-colors",
                    activePreset === preset.id
                      ? "border-[#38D5E0]/50 bg-[#38D5E0]/15 text-[#7FE7EE]"
                      : "border-white/10 bg-white/[0.03] text-[#C9D3E1] hover:bg-white/[0.07]",
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              <div>
                <div className="flex justify-between text-[11px] text-[#A3B1C6] mb-1">
                  <span>Largura (WW)</span>
                  <span className="oh-mono text-white">{Math.round(ww)}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={4000}
                  value={Math.min(4000, Math.max(1, Math.round(ww)))}
                  onChange={(e) => {
                    setWw(Number(e.target.value));
                    setActivePreset("auto");
                  }}
                  className="w-full accent-[#38D5E0]"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-[#A3B1C6] mb-1">
                  <span>Nível / Centro (WL)</span>
                  <span className="oh-mono text-white">{Math.round(wl)}</span>
                </div>
                <input
                  type="range"
                  min={-1200}
                  max={2500}
                  value={Math.min(2500, Math.max(-1200, Math.round(wl)))}
                  onChange={(e) => {
                    setWl(Number(e.target.value));
                    setActivePreset("auto");
                  }}
                  className="w-full accent-[#38D5E0]"
                />
              </div>
            </div>
          </section>

          {/* Série multi-corte / Scroll & Cine */}
          <section className="ossohub-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7FE7EE]">
                <Layers className="h-3.5 w-3.5" /> Cortes &amp; Cine
              </div>
              <span className="oh-mono text-xs text-[#A3B1C6]">
                {slices.length ? `${sliceIndex + 1} / ${slices.length}` : "0 / 0"}
              </span>
            </div>

            {seriesEntries.length > 1 && (
              <div>
                <label className="block text-[11px] text-[#A3B1C6] mb-1">Série carregada</label>
                <select
                  className="ossohub-input !py-1.5 text-xs"
                  value={activeSeriesUid}
                  onChange={(e) => {
                    const nextUid = e.target.value;
                    setActiveSeriesUid(nextUid);
                    setSliceIndex(0);
                    setCinePlaying(false);
                    const first = seriesMap[nextUid]?.[0];
                    if (first) {
                      setWw(first.autoWindowWidth);
                      setWl(first.autoWindowCenter);
                    }
                  }}
                >
                  {seriesEntries.map(([uid, list], idx) => {
                    const modality = list[0]?.metadata.modality || "IMG";
                    const countLabel = `${list.length} ${list.length === 1 ? "imagem" : "cortes"}`;
                    const description = list[0]?.metadata.seriesDescription;
                    const label = anonymized || !description
                      ? `Série ${idx + 1} · ${modality} · ${countLabel}`
                      : `Série ${idx + 1}: ${description} (${countLabel})`;
                    return (
                      <option key={uid} value={uid}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <input
              type="range"
              min={0}
              max={Math.max(0, slices.length - 1)}
              value={sliceIndex}
              disabled={slices.length <= 1}
              onChange={(e) => setSliceIndex(Number(e.target.value))}
              className="w-full accent-[#38D5E0] disabled:opacity-40"
            />

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={slices.length <= 1}
                onClick={() => setCinePlaying((v) => !v)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#38D5E0]/35 bg-[#38D5E0]/10 px-3 py-2 text-xs font-semibold text-[#7FE7EE] hover:bg-[#38D5E0]/20 disabled:opacity-40"
              >
                {cinePlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {cinePlaying ? "Pausar Cine" : "Reproduzir Cine"}
              </button>
              <select
                className="ossohub-input !w-24 !py-2 text-xs"
                value={cineFps}
                onChange={(e) => setCineFps(Number(e.target.value))}
                aria-label="Velocidade do cine em quadros por segundo"
              >
                <option value={5}>5 fps</option>
                <option value={10}>10 fps</option>
                <option value={15}>15 fps</option>
                <option value={24}>24 fps</option>
              </select>
            </div>
          </section>

          {/* Medições & Calibração */}
          <section className="ossohub-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7FE7EE]">
                <Ruler className="h-3.5 w-3.5" /> Medições ({currentMeasurements.length})
              </div>
              {currentMeasurements.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (!currentSlice) return;
                    setMeasurements((prev) => prev.filter((m) => m.sliceId !== currentSlice.id));
                  }}
                  className="text-[11px] text-red-300 hover:text-red-200"
                >
                  Limpar corte
                </button>
              )}
            </div>

            {manualSpacing && (
              <div className="flex items-center justify-between rounded-lg border border-pink-400/30 bg-pink-500/10 px-2.5 py-1.5 text-[11px] text-pink-200">
                <span>Manual: {manualSpacing.colMm.toFixed(3)} mm/px</span>
                <button
                  type="button"
                  onClick={() => setManualSpacing(null)}
                  className="underline hover:text-white"
                >
                  Remover
                </button>
              </div>
            )}

            {currentMeasurements.length === 0 ? (
              <p className="text-xs text-[#8C9AB0] leading-relaxed">
                Use <strong>Régua</strong>, <strong>Ângulo (3 pts)</strong> ou{" "}
                <strong>Cobb (4 pts)</strong> sobre a imagem. Pressione <code>Esc</code> para
                cancelar uma marcação em andamento.
              </p>
            ) : (
              <ul className="space-y-1.5 max-h-48 overflow-y-auto">
                {currentMeasurements.map((m, idx) => {
                  let valueText = "";
                  let kindLabel = "";
                  if (m.kind === "ruler") {
                    kindLabel = `Régua #${idx + 1}`;
                    valueText = formatDistanceLabel(m.points[0], m.points[1], effectiveSpacing);
                  } else if (m.kind === "angle") {
                    kindLabel = `Ângulo #${idx + 1}`;
                    const deg = angleThreePointsDeg(
                      m.points[0],
                      m.points[1],
                      m.points[2],
                      effectiveSpacing,
                    );
                    valueText = deg !== null ? `${deg.toFixed(1)}°` : "—";
                  } else {
                    kindLabel = `Cobb #${idx + 1}`;
                    const deg = cobbAngleDeg(
                      m.points[0],
                      m.points[1],
                      m.points[2],
                      m.points[3],
                      effectiveSpacing,
                    );
                    valueText = deg !== null ? `${deg.toFixed(1)}°` : "—";
                  }
                  return (
                    <li
                      key={m.id}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs"
                    >
                      <div>
                        <span className="text-[#A3B1C6] mr-2">{kindLabel}</span>
                        <span className="oh-mono font-semibold text-white">{valueText}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setMeasurements((prev) => prev.filter((item) => item.id !== m.id))
                        }
                        className="text-[#8C9AB0] hover:text-red-300"
                        aria-label={`Remover ${kindLabel}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
