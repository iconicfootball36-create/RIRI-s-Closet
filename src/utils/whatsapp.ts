import { Product, OrderItem } from '../types';

export const WHATSAPP_PHONE_NUMBER = '2349057914931';
export const WHATSAPP_DISPLAY_NUMBER = '+2349057914931';
export const TIKTOK_URL = 'https://www.tiktok.com/@favling001?_r=1&_t=ZS-98zj91FxIbU';
export const BRAND_LOCATION = 'Ekiti, Nigeria';

/**
 * Formats a number into Nigerian Naira string (e.g. 3000 -> ₦3,000)
 */
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getAbsoluteAssetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath) || typeof window === 'undefined') {
    return assetPath;
  }

  const origin = window.location.origin.replace('://ais-dev-', '://ais-pre-');
  return new URL(assetPath, origin).toString();
}

function formatProductImageLines(product: Product, fallbackImage: string): string {
  if (product.mediaItems && product.mediaItems.length >= 2) {
    return product.mediaItems
      .map((media) => `${media.label} image: ${getAbsoluteAssetUrl(media.src)}`)
      .join('\n');
  }
  return `Product image: ${getAbsoluteAssetUrl(fallbackImage)}`;
}

export function getProductOrderText(
  product: Product,
  selectedSize: string,
  selectedColorName: string,
  quantity: number = 1,
  imageUrl: string = product.images[0]
): string {
  const priceFormatted = formatNaira(product.price * quantity);
  const qtyText = quantity > 1 ? `\nQuantity: ${quantity}` : '';
  const imageLines = formatProductImageLines(product, imageUrl);

  return `Hello RIRI’s Closet, I would like to order:

Product: ${product.name}
Price: ${priceFormatted}${qtyText}
Size: ${selectedSize}
Color: ${selectedColorName}
${imageLines}

Please let me know if it is available and share payment / delivery details. Thank you!`;
}

/**
 * Builds standard WhatsApp direct order link for a single product selection
 */
export function getProductWhatsAppUrl(
  product: Product,
  selectedSize: string,
  selectedColorName: string,
  quantity: number = 1,
  imageUrl: string = product.images[0]
): string {
  const message = getProductOrderText(
    product,
    selectedSize,
    selectedColorName,
    quantity,
    imageUrl
  );
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getMultiItemOrderText(
  items: OrderItem[],
  promoCode?: string,
  discountAmount: number = 0
): string {
  if (items.length === 0) {
    return 'Hello RIRI’s Closet, I would like to make an inquiry about your available shorts.';
  }

  const itemsList = items
    .map((item, idx) => {
      const imageLines = formatProductImageLines(
        item.product,
        item.selectedColor.image || item.product.images[0]
      );
      return `${idx + 1}. ${item.product.name} (${item.selectedColor.name}, Size: ${item.selectedSize}) x${item.quantity} = ${formatNaira(item.product.price * item.quantity)}\n${imageLines}`;
    })
    .join('\n\n');

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const promoLine =
    promoCode && discountAmount > 0
      ? `\nSubtotal: ${formatNaira(subtotal)}\nPromo (${promoCode}): -${formatNaira(discountAmount)}`
      : '';

  return `Hello RIRI’s Closet, I would like to place an order for the following items:

${itemsList}
${promoLine}
*Total Amount: ${formatNaira(finalTotal)}*

Please confirm availability and share payment / delivery details. Thank you!`;
}

/**
 * Builds WhatsApp message for multi-item order (WhatsApp Bag)
 */
export function getMultiItemWhatsAppUrl(
  items: OrderItem[],
  promoCode?: string,
  discountAmount: number = 0
): string {
  const message = getMultiItemOrderText(items, promoCode, discountAmount);
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * General inquiry WhatsApp link
 */
export function getGeneralInquiryWhatsAppUrl(topic?: string): string {
  let message = `Hello RIRI’s Closet, I have an inquiry about your shorts collection.`;
  if (topic) {
    message = `Hello RIRI’s Closet, I would like to ask about ${topic}.`;
  }
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}
