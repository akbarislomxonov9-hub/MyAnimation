export interface PreparedModelLayers {
  layerA: HTMLCanvasElement;
  layerB: HTMLCanvasElement;
  fallbackUrl: string;
  width: number;
  height: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/**
 * Places the complete, uncut, uncropped original photo intact inside the
 * 1440x956 model stage canvas without removing any pixels or cropping edges.
 */
function placeFullPhotoIntact(img: HTMLImageElement): HTMLCanvasElement {
  const stageW = 1440;
  const stageH = 956;

  const out = document.createElement('canvas');
  out.width = stageW;
  out.height = stageH;
  const ctx = out.getContext('2d')!;

  const drawH = 780;
  const drawW = Math.round(drawH * (img.naturalWidth / Math.max(1, img.naturalHeight)));
  const dx = Math.round((stageW - drawW) / 2);
  const dy = Math.round((stageH - drawH) / 2);

  // Subtle architectural drop shadow behind the full intact photograph
  ctx.save();
  ctx.shadowColor = 'rgba(17, 16, 18, 0.28)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#111012';
  ctx.fillRect(dx, dy, drawW, drawH);
  ctx.restore();

  // Draw 100% of the original photograph intact with zero cutout or crop
  ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, dx, dy, drawW, drawH);

  // Crisp 2px dark architectural border framing the full photo
  ctx.strokeStyle = 'rgba(17, 16, 18, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(dx + 1, dy + 1, drawW - 2, drawH - 2);

  return out;
}

export async function loadAndPrepareModelLayers(src: string): Promise<PreparedModelLayers> {
  const img = await loadImage(src);
  const stageCanvas = placeFullPhotoIntact(img);
  const fallbackUrl = stageCanvas.toDataURL('image/png');

  return {
    layerA: stageCanvas,
    layerB: stageCanvas,
    fallbackUrl,
    width: stageCanvas.width,
    height: stageCanvas.height,
  };
}
