import React from 'react';
import { WhatsAppIcon } from './Icons';
import { WHATSAPP_PHONE_NUMBER, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

export const FloatingWhatsAppCTA: React.FC = () => {
  return (
    <aside
      aria-label="WhatsApp quick chat and ordering"
      className="hidden md:flex fixed bottom-5 right-5 z-40 flex-col items-end pointer-events-none"
    >
      <div className="pointer-events-auto">
        <a
          href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
            'Hello RIRI’s Closet, I would like to make an inquiry and place an order for shorts!'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-3 px-4 rounded-full shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
          title={`Order directly on WhatsApp: ${WHATSAPP_DISPLAY_NUMBER}`}
          aria-label="Order directly on WhatsApp"
        >
          <WhatsAppIcon className="w-5 h-5 fill-white" />
          <span className="text-xs font-bold">Chat & Order</span>
        </a>
      </div>
    </aside>
  );
};
