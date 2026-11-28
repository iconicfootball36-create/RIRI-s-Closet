import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, MessageCircle, Truck } from 'lucide-react';
import { OrderItem } from '../types';
import { WhatsAppIcon } from './Icons';
import { formatNaira, getMultiItemWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppBagModalProps {
  isOpen: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearBag: () => void;
}

export const WhatsAppBagModal: React.FC<WhatsAppBagModalProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) => {
  if (!isOpen) return null;

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const whatsAppUrl = getMultiItemWhatsAppUrl(items);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto border border-[#EAE2D6] max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#EAE2D6] flex items-center justify-between bg-[#F9F6F2]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F1ECE4] text-[#C48B71]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A]">
                Your WhatsApp Order Bag
              </h3>
              <p className="text-xs text-[#8E867E]">
                {items.length} {items.length === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F1ECE4] text-[#2D2A26] transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item list */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-4 flex-1">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F9F6F2] border border-[#EAE2D6] flex items-center justify-center text-[#8E867E]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-[#1A1A1A] text-base">
                Your order bag is empty
              </h4>
              <p className="text-xs text-[#5A554F] max-w-xs mx-auto">
                Explore our Lounge and Panty Shorts collection and add your favorite colors to order together.
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-[#333] transition-colors"
              >
                Explore Shorts Collection
              </button>
            </div>
          ) : (
            <>
              {items.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.selectedColor.name}-${item.selectedSize}-${index}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F9F6F2] border border-[#EAE2D6]"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-[#EAE2D6]"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <h5 className="font-serif font-bold text-sm text-[#1A1A1A] truncate">
                      {item.product.name}
                    </h5>
                    <div className="flex items-center gap-2 text-xs text-[#5A554F] mt-0.5">
                      <span className="flex items-center gap-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block border border-black/20"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        {item.selectedColor.name}
                      </span>
                      <span>•</span>
                      <span>{item.selectedSize.split(' ')[0]}</span>
                    </div>
                    <div className="text-xs font-bold text-[#C48B71] mt-1">
                      {formatNaira(item.product.price * item.quantity)}
                    </div>
                  </div>

                  {/* Quantity & Delete */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => onRemoveItem(index)}
                      type="button"
                      className="text-stone-400 hover:text-red-500 transition-colors p-1"
                      title="Remove item"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center border border-[#EAE2D6] rounded-full bg-white p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                        type="button"
                        className="p-1 text-stone-600 hover:text-black rounded-full"
                        aria-label={`Decrease quantity of ${item.product.name}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-[#1A1A1A]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        type="button"
                        className="p-1 text-stone-600 hover:text-black rounded-full"
                        aria-label={`Increase quantity of ${item.product.name}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-2 flex justify-between items-center text-xs text-[#8E867E]">
                <span>Want to clear all items?</span>
                <button
                  onClick={onClearBag}
                  type="button"
                  className="text-[#C48B71] hover:underline font-bold uppercase tracking-wider text-[11px]"
                >
                  Clear Bag
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer actions */}
        {items.length > 0 && (
          <div className="p-5 sm:p-6 border-t border-[#EAE2D6] bg-[#F9F6F2] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#5A554F] text-sm">Estimated Total:</span>
              <span className="font-bold text-xl sm:text-2xl text-[#C48B71]">
                {formatNaira(totalAmount)}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#5A554F]">
              <Truck className="w-4 h-4 text-[#C48B71] shrink-0" />
              <span>Payment via Bank Transfer • Delivery confirmed on WhatsApp</span>
            </div>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold uppercase tracking-wider py-3.5 px-6 rounded-full transition-all shadow-lg shadow-green-200 text-xs sm:text-sm text-center"
            >
              <WhatsAppIcon className="w-5 h-5 fill-white" />
              <span>Send All {items.length} Items to WhatsApp</span>
            </a>
          </div>
        )}

      </div>
    </div>
  );
};
