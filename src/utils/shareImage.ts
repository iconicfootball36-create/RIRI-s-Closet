import { OrderItem, Product } from '../types';
import { formatNaira } from './whatsapp';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawOrientedCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  rotateDeg: number = 0
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();

  const isQuarter = Math.abs(rotateDeg % 180) === 90;
  const effW = isQuarter ? img.naturalHeight : img.naturalWidth;
  const effH = isQuarter ? img.naturalWidth : img.naturalHeight;
  const scale = Math.max(dw / effW, dh / effH);

  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;

  ctx.translate(dx + dw / 2, dy + dh / 2);
  if (rotateDeg !== 0) {
    ctx.rotate((rotateDeg * Math.PI) / 180);
  }
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}

function drawPillTag(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  dark: boolean
) {
  ctx.save();
  ctx.font = 'bold 20px sans-serif';
  const metrics = ctx.measureText(text);
  const padX = 14;
  const w = metrics.width + padX * 2;
  const h = 32;

  ctx.fillStyle = dark ? 'rgba(35, 26, 30, 0.88)' : 'rgba(255, 255, 255, 0.94)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();

  ctx.fillStyle = dark ? '#FFFFFF' : '#231A1E';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX, y + h / 2 + 1);
  ctx.restore();
}

export async function renderProductOrderCardBlob(
  product: Product,
  fallbackImage?: string
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const hasFrontAndBack = Boolean(product.mediaItems && product.mediaItems.length >= 2);

  if (hasFrontAndBack && product.mediaItems) {
    // 1200 x 720 side-by-side Front & Back card with boutique footer
    canvas.width = 1200;
    canvas.height = 720;

    ctx.fillStyle = '#FFF8FA';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const [front, back] = product.mediaItems;
    const [frontImg, backImg] = await Promise.all([loadImage(front.src), loadImage(back.src)]);

    const panelW = 564;
    const panelH = 580;
    const topY = 24;

    drawOrientedCover(ctx, frontImg, 24, topY, panelW, panelH, front.rotateDeg || 0);
    drawOrientedCover(ctx, backImg, 612, topY, panelW, panelH, back.rotateDeg || 0);

    drawPillTag(ctx, front.label.toUpperCase(), 40, topY + 16, false);
    drawPillTag(ctx, back.label.toUpperCase(), 628, topY + 16, true);

    // Boutique Footer Strip
    ctx.fillStyle = '#231A1E';
    ctx.font = 'bold 28px serif';
    ctx.fillText(`RIRI’s Closet · ${product.name}`, 28, 654);

    ctx.fillStyle = '#DF3E78';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`${formatNaira(product.price)} · Order via WhatsApp`, 28, 692);
  } else {
    // Single product upright card (900 x 1080)
    const src = fallbackImage || product.images[0];
    const rotateDeg = product.imageRotations?.[src] || 0;
    const img = await loadImage(src);

    canvas.width = 900;
    canvas.height = 1080;

    ctx.fillStyle = '#FFF8FA';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawOrientedCover(ctx, img, 24, 24, 852, 924, rotateDeg);

    ctx.fillStyle = '#231A1E';
    ctx.font = 'bold 30px serif';
    ctx.fillText(`RIRI’s Closet · ${product.name}`, 28, 996);

    ctx.fillStyle = '#DF3E78';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`${formatNaira(product.price)} · Order via WhatsApp`, 28, 1038);
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to create image blob'));
      },
      'image/png',
      0.95
    );
  });
}

export async function renderBagOrderCardBlob(items: OrderItem[], total: number): Promise<Blob> {
  if (items.length === 1) {
    const only = items[0];
    return renderProductOrderCardBlob(only.product, only.selectedColor.image || only.product.images[0]);
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');

  const displayItems = items.slice(0, 4);
  const cols = 2;
  const rows = Math.ceil(displayItems.length / cols);
  const tileW = 460;
  const tileH = 440;
  const gap = 24;

  canvas.width = cols * tileW + (cols + 1) * gap;
  canvas.height = rows * tileH + (rows + 1) * gap + 96;

  ctx.fillStyle = '#FFF8FA';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const loaded = await Promise.all(
    displayItems.map(async (item) => {
      const src = item.selectedColor.image || item.product.images[0];
      const img = await loadImage(src);
      const rotateDeg = item.product.imageRotations?.[src] || 0;
      return { item, img, rotateDeg };
    })
  );

  loaded.forEach(({ item, img, rotateDeg }, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = gap + col * (tileW + gap);
    const y = gap + row * (tileH + gap);

    drawOrientedCover(ctx, img, x, y, tileW, tileH, rotateDeg);
    drawPillTag(ctx, `${item.quantity}x ${item.product.name.slice(0, 26)}`, x + 14, y + 14, true);
  });

  const footerY = canvas.height - 64;
  ctx.fillStyle = '#231A1E';
  ctx.font = 'bold 28px serif';
  ctx.fillText(`RIRI’s Closet Bag (${items.reduce((s, i) => s + i.quantity, 0)} items)`, gap, footerY);

  ctx.fillStyle = '#DF3E78';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText(`Total: ${formatNaira(total)}`, gap, footerY + 38);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to create bag collage blob'));
      },
      'image/png',
      0.95
    );
  });
}

export async function copyImageBlobToClipboard(blob: Blob): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }

  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}

export function canShareFiles(): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return false;
  if (typeof navigator.canShare !== 'function') return false;
  try {
    const testFile = new File(['x'], 'test.png', { type: 'image/png' });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export async function shareBlobWithText(
  blob: Blob,
  filename: string,
  title: string,
  text: string
): Promise<boolean> {
  if (!canShareFiles()) return false;
  try {
    const file = new File([blob], filename, { type: 'image/png' });
    await navigator.share({
      title,
      text,
      files: [file],
    });
    return true;
  } catch {
    return false;
  }
}

export function downloadImageBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
