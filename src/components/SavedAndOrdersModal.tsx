import React, { useEffect } from 'react';
import { X, Heart, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { formatNaira, getProductWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';
import { OrientedImage } from './OrientedImage';

interface SavedAndOrdersModalProps {
  isOpen: boolean;
  savedProducts: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onRemoveSaved: (productId: string) => void;
}

export const SavedAndOrdersModal: React.FC<SavedAndOrdersModalProps> = ({
  isOpen,
  savedProducts,
  onClose,
  onSelectProduct,
  onRemoveSaved,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/55 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Saved shorts"
        className="relative w-full max-w-lg bg-[#FFF8FA] sm:bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 border-t sm:border border-[#F3E4E9] h-[85vh] sm:h-auto sm:max-h-[85vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-4 bg-white border-b border-[#F3E4E9] flex items-center justify-between shrink-0">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#231A1E]">Saved Shorts</h3>
            <p className="text-[11px] text-[#8A737D] tabular-nums">
              {savedProducts.length} saved · Order any item directly on WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#FFF0F5] text-[#231A1E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-4 space-y-3">
          {savedProducts.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FCE7F0] flex items-center justify-center text-[#D9467A]">
                <Heart className="w-6 h-6" />
              </div>
              <p className="font-serif text-lg font-bold text-[#231A1E]">No saved shorts yet</p>
              <p className="text-xs text-[#8A737D] max-w-xs mx-auto">
                Tap the heart icon on any shorts pair to save your favorites here.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => {
              const directUrl = getProductWhatsAppUrl(
                product,
                product.sizes[0],
                product.colors[0]?.name || 'Standard',
                1,
                product.images[0]
              );

              return (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#F3E4E9]"
                >
                  <OrientedImage
                    src={product.images[0]}
                    alt={product.name}
                    rotateDeg={product.imageRotations?.[product.images[0]]}
                    className="w-16 h-20 rounded-xl bg-[#FBF4F6] shrink-0 cursor-pointer"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-[#8A737D]">{product.styleTag || product.category}</p>
                    <h4
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="font-semibold text-sm text-[#231A1E] truncate cursor-pointer hover:text-[#D9467A]"
                    >
                      {product.name}
                    </h4>
                    <p className="text-sm font-bold text-[#D9467A] mt-1 tabular-nums">
                      {formatNaira(product.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center gap-1"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
                      <span>Order</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(product.id)}
                      aria-label={`Remove ${product.name} from saved`}
                      className="p-2 text-[#9D8590] hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
