export interface CompressedImageResult {
  dataUrl: string;
  width: number;
  height: number;
}

const MAX_RAW_FILE_BYTES = 12 * 1024 * 1024; // 12 MB raw limit
const TARGET_MAX_WIDTH = 640;
const TARGET_MAX_HEIGHT = 853; // ~3:4 portrait aspect ratio

export async function compressProfilePhoto(
  file: File
): Promise<CompressedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('INVALID_IMAGE_TYPE');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('FILE_TOO_LARGE');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('READ_FAILED'));
      }
    };
    reader.onerror = () => reject(new Error('READ_FAILED'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('IMAGE_LOAD_FAILED'));
    image.src = rawDataUrl;
  });

  let targetWidth = img.naturalWidth || img.width;
  let targetHeight = img.naturalHeight || img.height;

  if (targetWidth > TARGET_MAX_WIDTH || targetHeight > TARGET_MAX_HEIGHT) {
    const widthRatio = TARGET_MAX_WIDTH / targetWidth;
    const heightRatio = TARGET_MAX_HEIGHT / targetHeight;
    const scale = Math.min(widthRatio, heightRatio);
    targetWidth = Math.max(1, Math.round(targetWidth * scale));
    targetHeight = Math.max(1, Math.round(targetHeight * scale));
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { dataUrl: rawDataUrl, width: targetWidth, height: targetHeight };
  }

  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
  return {
    dataUrl: compressedDataUrl,
    width: targetWidth,
    height: targetHeight,
  };
}
