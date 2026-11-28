import React, { useState } from 'react';
import { Heart, Play, Pause, Plus, Star } from 'lucide-react';
import { Product, ProductColor } from '../types';
import { formatNaira } from '../utils/whatsapp';
import { OrientedImage } from './OrientedImage';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: () => void;
  onSelect: (product: Product, selectedColor?: ProductColor, selectedSize?: string) => void;
  onQuickAdd: (product: Product, selectedColor: ProductColor, selectedSize: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSaved,
  onToggleSave,
  onSelect,
  onQuickAdd,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize] = useState<string>(product.sizes[0]);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const activeImage = selectedColor.image || product.images[0];
  const activeVideoUrl = selectedColor.videoUrl || product.videoUrl;
  const frontMedia = product.mediaItems?.[0];
  const backMedia = product.mediaItems?.[1];
  const hasFrontAndBack = Boolean(frontMedia && backMedia);

  return (
    <article className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#F3E4E9] hover:border-[#D9467A]/35 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
      {/* Top Image / Front & Back Split / 360° Video Preview */}
      <div
        className="relative aspect-[4/5] bg-[#FBF4F6] overflow-hidden cursor-pointer"
        onClick={() => onSelect(product, selectedColor, selectedSize)}
        onMouseEnter={() => {
          if (activeVideoUrl) setIsPlayingVideo(true);
        }}
        onMouseLeave={() => {
          if (activeVideoUrl) setIsPlayingVideo(false);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(product, selectedColor, selectedSize);
          }
        }}
        aria-label={`View ${product.name}`}
      >
        {activeVideoUrl && isPlayingVideo ? (
          <video
            src={activeVideoUrl}
            poster={activeImage}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-center"
            aria-label={`${product.name} 360 preview`}
          />
        ) : hasFrontAndBack && frontMedia && backMedia ? (
          <div className="w-full h-full flex flex-col divide-y divide-[#F3E4E9]">
            <div className="relative h-1/2 w-full overflow-hidden bg-[#FBF4F6]">
              <OrientedImage
                src={frontMedia.src}
                alt={`${product.name} — Front`}
                rotateDeg={frontMedia.rotateDeg}
                fit="cover"
                className="w-full h-full"
                imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-xs text-[#231A1E] text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md border border-[#F3E4E9]">
                {frontMedia.label}
              </span>
            </div>
            <div className="relative h-1/2 w-full overflow-hidden bg-[#FBF4F6]">
              <OrientedImage
                src={backMedia.src}
                alt={`${product.name} — Back`}
                rotateDeg={backMedia.rotateDeg}
                fit="cover"
                className="w-full h-full"
                imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute bottom-2 left-2 z-10 bg-[#231A1E]/85 backdrop-blur-xs text-white text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md">
                {backMedia.label}
              </span>
            </div>
          </div>
        ) : (
          <OrientedImage
            src={activeImage}
            alt={`${product.name} in ${selectedColor.name}`}
            rotateDeg={product.imageRotations?.[activeImage]}
            fit="cover"
            className="w-full h-full"
            imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
          />
        )}

        {/* Top-Right Wishlist Heart Button (40px+ touch zone) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave();
          }}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute top-2 right-2 z-20 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-white/90 backdrop-blur-xs shadow-xs border border-[#F3E4E9] hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#D9467A] text-[#D9467A]' : 'text-[#6B5A62]'
            }`}
          />
        </button>

        {/* Bottom-Left 360 Video Pill Toggle (only when video exists) */}
        {activeVideoUrl && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlayingVideo((prev) => !prev);
            }}
            className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1 bg-[#231A1E]/75 hover:bg-[#231A1E] backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer"
            aria-label={isPlayingVideo ? `Pause ${product.name} video` : `Play ${product.name} 360 video`}
          >
            {isPlayingVideo ? (
              <>
                <Pause className="w-2.5 h-2.5 fill-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-white" />
                <span>360°</span>
              </>
            )}
          </button>
        )}

        {/* Subtle Quick + Bag icon button bottom-right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product, selectedColor, selectedSize);
          }}
          aria-label={`Quick add ${product.name} to bag`}
          title="Quick add to bag"
          className="absolute bottom-2.5 right-2.5 z-20 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-[#D9467A] hover:bg-[#C13467] text-white shadow-md shadow-[#D9467A]/30 active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Card Body — Clean Boutique Metadata */}
      <div className="p-3 sm:p-4 flex flex-col gap-1.5 flex-1 justify-between">
        <div>
          <p className="text-[11px] font-medium text-[#8A737D] truncate">
            {product.styleTag || product.category}
            {product.badge ? ` · ${product.badge}` : ''}
          </p>

          <h3
            onClick={() => onSelect(product, selectedColor, selectedSize)}
            className="font-semibold text-xs sm:text-sm text-[#231A1E] hover:text-[#D9467A] transition-colors cursor-pointer line-clamp-1 mt-0.5"
          >
            {product.name}
          </h3>
        </div>

        {/* Price + Rating Row */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-bold text-[#231A1E] tabular-nums">
              {formatNaira(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-[#B39CA6] line-through tabular-nums hidden sm:inline">
                {formatNaira(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-0.5 text-[11px] font-semibold text-[#6B5A62] tabular-nums shrink-0">
            <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
            <span>{(product.rating ?? 4.9).toFixed(1)}</span>
          </div>
        </div>

        {/* Subtle Color Swatches */}
        {product.colors.length > 1 && (
          <div className="flex items-center gap-1 pt-1">
            {product.colors.slice(0, 4).map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-[#D9467A] ring-offset-1 scale-110 border-white'
                      : 'border-black/15 hover:scale-105'
                  }`}
                />
              );
            })}
            {product.colors.length > 4 && (
              <span className="text-[10px] font-semibold text-[#8A737D] ml-0.5">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
