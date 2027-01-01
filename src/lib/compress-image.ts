const MAX_IMAGE_SIDE = 1280;
const JPEG_QUALITY = 0.86;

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

const sourceSize = (source: ImageBitmap | HTMLImageElement): { width: number; height: number } => {
  if ("naturalWidth" in source) {
    return {
      width: source.width || source.naturalWidth,
      height: source.height || source.naturalHeight,
    };
  }
  return { width: source.width, height: source.height };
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

export const compressImage = async (image: Blob): Promise<Blob> => {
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

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error("Не получилось подготовить фото"));
      },
      "image/jpeg",
      JPEG_QUALITY,
    );
  });
};
