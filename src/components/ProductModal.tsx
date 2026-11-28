import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowLeft,
  Check,
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  HelpCircle,
  Play,
  Image as ImageIcon,
  Star,
  Truck,
  Copy,
  Share2,
  Download,
} from 'lucide-react';
import { Product, ProductColor } from '../types';
import { WhatsAppIcon } from './Icons';
import { formatNaira, getProductOrderText, getProductWhatsAppUrl } from '../utils/whatsapp';
import {
  canShareFiles,
  copyImageBlobToClipboard,
  downloadImageBlob,
  renderProductOrderCardBlob,
  shareBlobWithText,
} from '../utils/shareImage';
import { OrientedImage } from './OrientedImage';

interface ProductModalProps {
  product: Product | null;
  initialColor?: ProductColor;
  initialSize?: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onClose: () => void;
  onAddToBag: (product: Product, selectedColor: ProductColor, selectedSize: string, quantity: number) => void;
  onOpenBag: () => void;
  onOpenSizeGuide: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialColor,
  initialSize,
  isSaved,
  onToggleSave,
  onClose,
  onAddToBag,
  onOpenBag,
  onOpenSizeGuide,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    initialColor || product?.colors[0] || { name: '', hex: '', bgClass: '' }
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    initialSize || product?.sizes[0] || ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'both' | 'single'>('both');
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const [addedToast, setAddedToast] = useState(false);
  const [orderCardBlob, setOrderCardBlob] = useState<Blob | null>(null);
  const [photoStatus, setPhotoStatus] = useState<string>('');
  const supportsFileShare = canShareFiles();

  useEffect(() => {
    if (initialColor) setSelectedColor(initialColor);
    else if (product?.colors[0]) setSelectedColor(product.colors[0]);
    if (initialSize) setSelectedSize(initialSize);
    else if (product?.sizes[0]) setSelectedSize(product.sizes[0]);
    setActiveImageIndex(0);
    setViewMode(product?.mediaItems && product.mediaItems.length >= 2 ? 'both' : 'single');
    setShowVideo(Boolean(initialColor?.videoUrl || product?.videoUrl));
    setQuantity(1);
    setAddedToast(false);
    setPhotoStatus('');
  }, [product, initialColor, initialSize]);

  useEffect(() => {
    if (!product) {
      setOrderCardBlob(null);
      return;
    }
    let cancelled = false;
    renderProductOrderCardBlob(product, selectedColor.image || product.images[0])
      .then((blob) => {
        if (!cancelled) setOrderCardBlob(blob);
      })
      .catch(() => {
        if (!cancelled) setOrderCardBlob(null);
      });
    return () => {
      cancelled = true;
    };
  }, [product, selectedColor]);

  useEffect(() => {
    if (!product) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [product]);

  if (!product) return null;

  const hasFrontAndBack = Boolean(product.mediaItems && product.mediaItems.length >= 2);
  const activeImage = selectedColor.image || product.images[activeImageIndex] || product.images[0];
  const activeRotateDeg =
    product.mediaItems?.[activeImageIndex]?.rotateDeg ?? product.imageRotations?.[activeImage] ?? 0;
  const activeVideoUrl = selectedColor.videoUrl || product.videoUrl;
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const orderText = getProductOrderText(
    product,
    selectedSize,
    selectedColor.name,
    quantity,
    activeImage
  );

  const directWhatsAppUrl = getProductWhatsAppUrl(
    product,
    selectedSize,
    selectedColor.name,
    quantity,
    activeImage
  );

  const handleCopyPhoto = async () => {
    const blob = orderCardBlob || (await renderProductOrderCardBlob(product, activeImage).catch(() => null));
    if (!blob) return;
    const copied = await copyImageBlobToClipboard(blob);
    setPhotoStatus(copied ? 'Photo copied! Paste in WhatsApp chat.' : 'Copy unsupported — tap Save Photo.');
  };

  const handleSharePhoto = async () => {
    const blob = orderCardBlob || (await renderProductOrderCardBlob(product, activeImage).catch(() => null));
    if (!blob) return;
    await shareBlobWithText(blob, `${product.slug}.png`, product.name, orderText);
  };

  const handleDownloadPhoto = async () => {
    const blob = orderCardBlob || (await renderProductOrderCardBlob(product, activeImage).catch(() => null));
    if (!blob) return;
    downloadImageBlob(blob, `${product.slug}-riri-closet.png`);
    setPhotoStatus('Photo saved! Attach it in WhatsApp.');
  };

  const handleAddBagClick = () => {
    onAddToBag(product, selectedColor, selectedSize, quantity);
    setAddedToast(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 md:p-6 bg-black/55 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative w-full max-w-4xl bg-[#FFF8FA] sm:bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 border-t sm:border border-[#F3E4E9] h-[94vh] sm:h-auto sm:max-h-[92vh] flex flex-col"
      >
        {/* Top Mobile Sheet Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-white/95 backdrop-blur-md border-b border-[#F3E4E9] shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#FFF0F5] text-[#231A1E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 sm:hidden" />
            <X className="w-5 h-5 hidden sm:block" />
          </button>

          <span className="text-xs font-semibold text-[#6B5A62] truncate px-2">
            {product.category}
          </span>

          <button
            type="button"
            onClick={onToggleSave}
            aria-label={isSaved ? 'Remove from saved' : 'Save item'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#FFF0F5] text-[#231A1E] transition-colors cursor-pointer"
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#D9467A] text-[#D9467A]' : 'text-[#6B5A62]'}`} />
          </button>
        </div>

        {/* Floating Added-to-Bag Banner */}
        {addedToast && (
          <div className="mx-4 mt-3 px-4 py-2.5 rounded-2xl bg-[#231A1E] text-white flex items-center justify-between gap-3 shadow-lg shrink-0">
            <div className="flex items-center gap-2 text-xs font-medium min-w-0">
              <Check className="w-4 h-4 text-[#25D366] shrink-0" />
              <span className="truncate">Added {product.name} to bag</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
              className="text-xs font-bold text-[#F48FB1] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Bag →
            </button>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7">
          {/* Left Column: Media Preview */}
          <div className="md:col-span-6 flex flex-col gap-3">
            {hasFrontAndBack && product.mediaItems ? (
              <>
                {/* Front & Back View Mode Selector */}
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-[#FBF4F6] border border-[#F3E4E9]">
                  <button
                    type="button"
                    onClick={() => setViewMode('both')}
                    className={`py-1.5 px-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === 'both'
                        ? 'bg-[#231A1E] text-white'
                        : 'text-[#6B5A62] hover:text-[#231A1E]'
                    }`}
                  >
                    Front & Back
                  </button>
                  {product.mediaItems.map((media, idx) => {
                    const isActive = viewMode === 'single' && activeImageIndex === idx;
                    return (
                      <button
                        key={media.label}
                        type="button"
                        onClick={() => {
                          setViewMode('single');
                          setActiveImageIndex(idx);
                          setShowVideo(false);
                        }}
                        className={`py-1.5 px-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#D9467A] text-white'
                            : 'text-[#6B5A62] hover:text-[#231A1E]'
                        }`}
                      >
                        {media.label}
                      </button>
                    );
                  })}
                </div>

                {viewMode === 'both' ? (
                  <div className="grid grid-cols-1 gap-2.5">
                    {product.mediaItems.map((media, idx) => (
                      <div
                        key={media.label}
                        onClick={() => {
                          setViewMode('single');
                          setActiveImageIndex(idx);
                        }}
                        className="relative aspect-[4/3] bg-[#FBF4F6] rounded-2xl overflow-hidden border border-[#F3E4E9] cursor-pointer group"
                      >
                        <OrientedImage
                          src={media.src}
                          alt={`${product.name} — ${media.label}`}
                          rotateDeg={media.rotateDeg}
                          fit="contain"
                          className="w-full h-full bg-[#FBF4F6]"
                          imgClassName="group-hover:scale-[1.02] transition-transform duration-200"
                        />
                        <span
                          className={`absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs ${
                            idx === 0
                              ? 'bg-white/95 text-[#231A1E] border border-[#F3E4E9]'
                              : 'bg-[#231A1E]/90 text-white'
                          }`}
                        >
                          {media.label} View
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] bg-[#FBF4F6] rounded-2xl overflow-hidden border border-[#F3E4E9]">
                    <OrientedImage
                      src={activeImage}
                      alt={`${product.name} — ${product.mediaItems[activeImageIndex]?.label || 'View'}`}
                      rotateDeg={activeRotateDeg}
                      fit="contain"
                      className="w-full h-full bg-[#FBF4F6]"
                    />
                    <span className="absolute top-3 left-3 bg-[#231A1E]/85 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {product.mediaItems[activeImageIndex]?.label || 'Photo'} View
                    </span>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="relative aspect-[4/5] bg-[#FBF4F6] rounded-2xl overflow-hidden border border-[#F3E4E9]">
                  {activeVideoUrl && showVideo ? (
                    <video
                      src={activeVideoUrl}
                      poster={activeImage}
                      autoPlay
                      loop
                      controls
                      playsInline
                      muted
                      className="w-full h-full object-cover object-center bg-black"
                    />
                  ) : (
                    <OrientedImage
                      src={activeImage}
                      alt={`${product.name} preview`}
                      rotateDeg={activeRotateDeg}
                      fit="cover"
                      className="w-full h-full"
                    />
                  )}

                  {activeVideoUrl && (
                    <button
                      type="button"
                      onClick={() => setShowVideo((prev) => !prev)}
                      className="absolute top-3 right-3 bg-[#231A1E]/80 hover:bg-[#231A1E] backdrop-blur-xs text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {showVideo ? (
                        <>
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Photo</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>360° Video</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Thumbnail Switcher */}
                {(product.images.length > 1 || activeVideoUrl) && (
                  <div className="grid grid-cols-4 gap-2">
                    {activeVideoUrl && (
                      <button
                        type="button"
                        onClick={() => setShowVideo(true)}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all bg-[#231A1E] cursor-pointer ${
                          showVideo
                            ? 'border-[#D9467A] ring-2 ring-[#D9467A]/25'
                            : 'border-[#F3E4E9] opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={activeImage}
                          alt="360 Video Preview"
                          className="w-full h-full object-cover opacity-70"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute inset-0 flex flex-col items-center justify-center text-white text-[10px] font-bold bg-black/25">
                          <Play className="w-4 h-4 fill-white mb-0.5" />
                          360°
                        </span>
                      </button>
                    )}
                    {product.images.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setShowVideo(false);
                          setActiveImageIndex(idx);
                        }}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          !showVideo && activeImageIndex === idx
                            ? 'border-[#D9467A] ring-2 ring-[#D9467A]/25'
                            : 'border-[#F3E4E9] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <OrientedImage
                          src={imgUrl}
                          alt={`Thumbnail ${idx + 1}`}
                          rotateDeg={product.imageRotations?.[imgUrl]}
                          className="w-full h-full"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Column: Details & Variants */}
          <div className="md:col-span-6 flex flex-col gap-5 pb-4">
            {/* Kicker, Title, Rating, Price */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#D9467A]">
                {product.badge ? `${product.badge} · ` : ''}
                {product.styleTag || product.category}
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#231A1E] leading-tight">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 text-xs text-[#6B5A62] tabular-nums">
                <span className="inline-flex items-center gap-1 font-semibold text-[#231A1E]">
                  <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  {(product.rating ?? 4.9).toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.reviewCount ?? 28} reviews</span>
                <span aria-hidden="true">·</span>
                <span>{product.fabric}</span>
              </div>

              <div className="flex items-baseline gap-2.5 pt-1">
                <span className="text-2xl sm:text-3xl font-bold text-[#231A1E] tabular-nums">
                  {formatNaira(product.price * quantity)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#B39CA6] line-through tabular-nums">
                    {formatNaira(product.originalPrice * quantity)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold text-[#D9467A] bg-[#FCE7F0] px-2 py-0.5 rounded-full tabular-nums">
                    -{discountPercent}%
                  </span>
                )}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2 pt-3 border-t border-[#F3E4E9]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#231A1E]">Size</span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="text-[#D9467A] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Size guide</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#231A1E] text-white border-[#231A1E]'
                          : 'bg-white text-[#6B5A62] border-[#F3E4E9] hover:border-[#D9467A]/40'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#231A1E]">Color</span>
                <span className="text-[#6B5A62] font-medium">{selectedColor.name}</span>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                {product.colors.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      style={{ backgroundColor: color.hex }}
                      aria-label={`Choose ${color.name}`}
                      title={color.name}
                      className={`w-8 h-8 rounded-full border transition-transform relative cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-[#D9467A] ring-offset-2 scale-110 border-white'
                          : 'border-black/20 hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Description & Why You'll Love It */}
            <div className="space-y-2.5 pt-3 border-t border-[#F3E4E9]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A737D]">
                Why you’ll love it
              </h3>
              <p className="text-xs sm:text-sm text-[#4A3B42] leading-relaxed">
                {product.description}
              </p>
              <ul className="space-y-1.5 pt-1">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-[#4A3B42]">
                    <Check className="w-3.5 h-3.5 text-[#D9467A] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dispatch & Photo Attachment Helper */}
            <div className="p-3.5 rounded-2xl bg-white sm:bg-[#FFF8FA] border border-[#F3E4E9] space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs text-[#6B5A62]">
                <Truck className="w-4 h-4 text-[#D9467A] shrink-0" />
                <span>Send this photo directly in WhatsApp (tap Copy or Share Photo):</span>
              </div>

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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#FFF0F5] text-[#231A1E] border border-[#F3E4E9] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#D9467A]" />
                  <span>Copy Photo</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPhoto}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#FFF0F5] text-[#231A1E] border border-[#F3E4E9] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#D9467A]" />
                  <span>Save Photo</span>
                </button>
              </div>

              {photoStatus && (
                <p className="text-[11px] font-semibold text-emerald-700">{photoStatus}</p>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="p-3.5 sm:px-7 sm:py-4 bg-white border-t border-[#F3E4E9] flex items-center gap-2.5 shrink-0">
          {/* Quantity Stepper */}
          <div className="flex items-center border border-[#F3E4E9] rounded-full bg-[#FFF8FA] p-1 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-[#231A1E] disabled:opacity-35 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-7 text-center text-xs font-bold text-[#231A1E] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-[#231A1E] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Primary WhatsApp Order CTA (auto-copies photo when supported) */}
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (orderCardBlob) {
                copyImageBlobToClipboard(orderCardBlob).then((copied) => {
                  if (copied) setPhotoStatus('Photo copied — paste it into WhatsApp!');
                });
              }
            }}
            className="flex-1 min-h-[44px] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] active:scale-[0.99] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-md shadow-[#25D366]/25 transition-all whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
            <span className="tabular-nums">Order on WhatsApp · {formatNaira(product.price * quantity)}</span>
          </a>

          {/* Secondary Add to WhatsApp Bag Button */}
          <button
            type="button"
            onClick={handleAddBagClick}
            aria-label={`Add ${product.name} to WhatsApp bag`}
            title="Add to WhatsApp bag"
            className="min-h-[44px] min-w-[44px] sm:px-4 flex items-center justify-center gap-1.5 bg-[#231A1E] hover:bg-[#3A2C32] text-white text-xs font-bold rounded-full transition-colors shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
};
