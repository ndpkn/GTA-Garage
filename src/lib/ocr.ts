import { createWorker, PSM, type Worker } from "tesseract.js";

const OCR_BASE = "/tesseract";
const MAX_IMAGE_SIDE = 1100;
const OCR_TIMEOUT_MS = 30000;
const CHAR_WHITELIST = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-'().Üü ";

let workerPromise: Promise<Worker> | undefined;

const withTimeout = <T,>(promise: Promise<T>, ms: number, message: string): Promise<T> => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

const decodeImage = async (image: Blob): Promise<ImageBitmap | HTMLImageElement> => {
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(image, { imageOrientation: "from-image" });
    } catch {
      // Safari can still decode some camera formats through an <img> element.
    }
  }

  const url = URL.createObjectURL(image);
  try {
    const element = new Image();
    element.src = url;
    await element.decode();
    return element;
  } finally {
    URL.revokeObjectURL(url);
  }
};

const fitSize = (width: number, height: number): { width: number; height: number } => {
  const longest = Math.max(width, height);
  if (longest <= MAX_IMAGE_SIDE) return { width, height };
  const scale = MAX_IMAGE_SIDE / longest;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
};

const sourceSize = (source: ImageBitmap | HTMLImageElement): { width: number; height: number } => {
  if ("naturalWidth" in source) {
    return {
      width: source.width || source.naturalWidth,
      height: source.height || source.naturalHeight,
    };
  }
  return { width: source.width, height: source.height };
};

const prepareImage = async (image: Blob): Promise<Blob> => {
  const source = await decodeImage(image);
  const { width: sourceWidth, height: sourceHeight } = sourceSize(source);
  const size = fitSize(sourceWidth, sourceHeight);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Не получилось подготовить фото");
  }
  context.drawImage(source, 0, 0, size.width, size.height);
  if ("close" in source && typeof source.close === "function") source.close();

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error("Не получилось подготовить фото"));
      },
      "image/jpeg",
      0.86,
    );
  });

  return blob;
};

const createOcrWorker = async (): Promise<Worker> => {
  const worker = await createWorker("eng", 1, {
    workerPath: `${OCR_BASE}/worker.min.js`,
    corePath: `${OCR_BASE}/core`,
    langPath: `${OCR_BASE}/lang`,
    cachePath: "gta-garage-fast",
    workerBlobURL: false,
  });

  await worker.setParameters({
    tessedit_pageseg_mode: PSM.SPARSE_TEXT,
    tessedit_char_whitelist: CHAR_WHITELIST,
  });

  return worker;
};

const getWorker = async (): Promise<Worker> => {
  if (!workerPromise) {
    workerPromise = withTimeout(createOcrWorker(), OCR_TIMEOUT_MS, "OCR worker timeout").catch((error: unknown) => {
      workerPromise = undefined;
      throw error;
    });
  }
  return workerPromise;
};

const resetWorker = async (): Promise<void> => {
  const pending = workerPromise;
  workerPromise = undefined;
  if (!pending) return;
  try {
    const worker = await pending;
    await worker.terminate();
  } catch {
    // The worker may already be broken; the next scan will create a new one.
  }
};

export const preloadOcr = (): Promise<Worker> => {
  return getWorker();
};

export const readScreenText = async (image: Blob): Promise<string> => {
  const prepared = await prepareImage(image);
  const worker = await getWorker();
  try {
    const result = await withTimeout(worker.recognize(prepared), OCR_TIMEOUT_MS, "OCR timeout");
    return (result.data?.text || "").trim();
  } catch (error) {
    await resetWorker();
    throw error;
  }
};
