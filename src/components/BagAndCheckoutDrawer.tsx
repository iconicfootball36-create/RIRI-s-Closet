import React, { useState, useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Tag, Copy, Share2, Download } from 'lucide-react';
import { OrderItem } from '../types';
import { WhatsAppIcon } from './Icons';
import {
  formatNaira,
  getMultiItemOrderText,
  getMultiItemWhatsAppUrl,
} from '../utils/whatsapp';
import {
  canShareFiles,
  copyImageBlobToClipboard,
  downloadImageBlob,
  renderBagOrderCardBlob,
  shareBlobWithText,
} from '../utils/shareImage';
import { OrientedImage } from './OrientedImage';

interface BagAndCheckoutDrawerProps {
  isOpen: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearBag: () => void;
}

export const BagAndCheckoutDrawer: React.FC<BagAndCheckoutDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [promoError, setPromoError] = useState('');
  const [bagCardBlob, setBagCardBlob] = useState<Blob | null>(null);
  const [photoStatus, setPhotoStatus] = useState('');
  const supportsFileShare = canShareFiles();

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo === 'RIRI10') {
    discountAmount = Math.round(subtotal * 0.1);
  } else if (appliedPromo === 'RIRI500' && subtotal >= 5000) {
    discountAmount = 500;
  }

  const grandTotal = Math.max(0, subtotal - discountAmount);

  useEffect(() => {
    if (isOpen) {
      setPromoError('');
      setPhotoStatus('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || items.length === 0) {
      setBagCardBlob(null);
      return;
    }
    let cancelled = false;
    renderBagOrderCardBlob(items, grandTotal)
      .then((blob) => {
        if (!cancelled) setBagCardBlob(blob);
      })
      .catch(() => {
        if (!cancelled) setBagCardBlob(null);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, items, grandTotal]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    setPromoError('');
    if (!code) return;

    if (code === 'RIRI10') {
      setAppliedPromo('RIRI10');
      setPromoInput('');
    } else if (code === 'RIRI500') {
      if (subtotal < 5000) {
        setPromoError('RIRI500 requires a subtotal of at least ₦5,000.');
        return;
      }
      setAppliedPromo('RIRI500');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try RIRI10 for 10% off.');
    }
  };

  const whatsappOrderText = getMultiItemOrderText(
    items,
    appliedPromo || undefined,
    discountAmount
  );

  const whatsappOrderUrl = getMultiItemWhatsAppUrl(
    items,
    appliedPromo || undefined,
    discountAmount
  );

  const handleCopyPhoto = async () => {
    const blob = bagCardBlob || (await renderBagOrderCardBlob(items, grandTotal).catch(() => null));
    if (!blob) return;
    const copied = await copyImageBlobToClipboard(blob);
    setPhotoStatus(copied ? 'Bag photo copied! Paste in WhatsApp chat.' : 'Copy unsupported — tap Save Photo.');
  };

  const handleSharePhoto = async () => {
    const blob = bagCardBlob || (await renderBagOrderCardBlob(items, grandTotal).catch(() => null));
    if (!blob) return;
    await shareBlobWithText(blob, 'riri-closet-bag.png', 'RIRI’s Closet Bag', whatsappOrderText);
  };

  const handleDownloadPhoto = async () => {
    const blob = bagCardBlob || (await renderBagOrderCardBlob(items, grandTotal).catch(() => null));
    if (!blob) return;
    downloadImageBlob(blob, 'riri-closet-bag.png');
    setPhotoStatus('Bag photo saved! Attach it in WhatsApp.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/55 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="My Bag"
        className="relative w-full max-w-lg bg-[#FFF8FA] sm:bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 border-t sm:border border-[#F3E4E9] h-[90vh] sm:h-auto sm:max-h-[90vh] flex flex-col"
      >
        {/* Top Bar */}
        <div className="px-4 py-3.5 bg-white border-b border-[#F3E4E9] flex items-center justify-between shrink-0">
          {items.length > 0 ? (
            <button
              type="button"
              onClick={onClearBag}
              className="text-xs font-semibold text-[#8A737D] hover:text-red-500 px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          ) : (
            <div className="w-10" />
          )}

          <div className="text-center">
            <h3 className="font-serif text-lg font-bold text-[#231A1E]">My Bag</h3>
            {items.length > 0 && (
              <p className="text-[11px] text-[#8A737D] tabular-nums">
                {items.reduce((s, i) => s + i.quantity, 0)} items · Orders via WhatsApp
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#FFF0F5] text-[#231A1E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bag Items */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-5 space-y-3.5">
          {items.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FCE7F0] flex items-center justify-center text-[#D9467A]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#231A1E]">
                Your bag is empty
              </h4>
              <p className="text-xs sm:text-sm text-[#8A737D] max-w-xs mx-auto">
                Tap any shorts in our collection to add them to your bag and order directly on WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#D9467A] hover:bg-[#C13467] text-white text-xs font-bold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Browse Shorts
              </button>
            </div>
          ) : (
            <>
              {items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedColor.name}-${item.selectedSize}-${idx}`}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#F3E4E9]"
                >
                  <OrientedImage
                    src={item.selectedColor.image || item.product.images[0]}
                    alt={item.product.name}
                    rotateDeg={
                      item.product.imageRotations?.[
                        item.selectedColor.image || item.product.images[0]
                      ]
                    }
                    className="w-16 h-20 rounded-xl bg-[#FBF4F6] shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-[#231A1E] truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-[#8A737D] mt-0.5 truncate">
                      {item.selectedColor.name} · {item.selectedSize.split(' ')[0]}
                    </p>
                    <p className="text-sm font-bold text-[#D9467A] mt-1 tabular-nums">
                      {formatNaira(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label={`Remove ${item.product.name}`}
                      className="p-1.5 text-[#9D8590] hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-[#F3E4E9] rounded-full bg-[#FFF8FA] p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white text-[#231A1E] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white text-[#231A1E] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="pt-2 space-y-1.5">
                <div className="flex items-center gap-2 bg-white border border-[#F3E4E9] rounded-2xl p-1.5 pl-3">
                  <Tag className="w-4 h-4 text-[#D9467A] shrink-0" />
                  <input
                    type="text"
                    placeholder="Promo code (try RIRI10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 text-xs sm:text-sm bg-transparent text-[#231A1E] placeholder-[#9D8590] focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-[#231A1E] hover:bg-[#3A2C32] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl">
                    <span>
                      <strong>{appliedPromo}</strong> applied — you saved {formatNaira(discountAmount)}!
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo('')}
                      className="font-bold underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {promoError && <p className="text-xs text-red-600 px-1">{promoError}</p>}
              </form>

              {/* Cost Breakdown */}
              <div className="bg-white rounded-2xl border border-[#F3E4E9] p-4 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-[#6B5A62]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#231A1E] tabular-nums">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Promo ({appliedPromo})</span>
                    <span className="font-bold tabular-nums">-{formatNaira(discountAmount)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#F3E4E9] flex justify-between text-base font-bold text-[#231A1E]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatNaira(grandTotal)}</span>
                </div>
              </div>

              {/* Photo Attachment Controls */}
              <div className="bg-white rounded-2xl border border-[#F3E4E9] p-3.5 space-y-2">
                <p className="text-[11px] text-[#6B5A62]">
                  Send your bag photo directly inside WhatsApp:
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {supportsFileShare && (
                    <button
                      type="button"
                      onClick={handleSharePhoto}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D9467A] hover:bg-[#C13467] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Photo + Order</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyPhoto}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8FA] hover:bg-[#FFF0F5] text-[#231A1E] border border-[#F3E4E9] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#D9467A]" />
                    <span>Copy Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPhoto}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8FA] hover:bg-[#FFF0F5] text-[#231A1E] border border-[#F3E4E9] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#D9467A]" />
                    <span>Save Photo</span>
                  </button>
                </div>
                {photoStatus && (
                  <p className="text-[11px] font-semibold text-emerald-700">{photoStatus}</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* WhatsApp-only Order CTA */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-[#F3E4E9] shrink-0">
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (bagCardBlob) {
                  copyImageBlobToClipboard(bagCardBlob).then((copied) => {
                    if (copied) setPhotoStatus('Bag photo copied — paste it into WhatsApp!');
                  });
                }
              }}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm rounded-full shadow-md shadow-[#25D366]/25 transition-all tabular-nums"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>Order on WhatsApp · {formatNaira(grandTotal)}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
