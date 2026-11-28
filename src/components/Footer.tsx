import React from 'react';
import { MapPin, Heart, Phone } from 'lucide-react';
import { WhatsAppIcon, TikTokIcon } from './Icons';
import {
  WHATSAPP_PHONE_NUMBER,
  WHATSAPP_DISPLAY_NUMBER,
  TIKTOK_URL,
  BRAND_LOCATION,
} from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#231A1E] text-[#FFF8FA] pt-12 pb-24 md:pb-12 border-t border-[#3A2C32]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.jpg"
                alt="RIRI’s Closet"
                className="w-9 h-9 rounded-full object-cover border border-white/20"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif text-xl font-bold text-white">RIRI’s Closet</span>
            </div>
            <p className="text-[#D8C5CD] text-xs sm:text-sm leading-relaxed max-w-sm">
              Nigerian women’s boutique based in Ekiti, offering graphic denim shorts (₦5,000), breathable lounge shorts (₦5,000), and seamless panty shorts (₦2,500) in all sizes and colors.
            </p>

            <div className="pt-1 flex items-center gap-2.5">
              <a
                href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
                  'Hello RIRI’s Closet!'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1EBE5D] transition-colors"
                aria-label="Message RIRI's Closet on WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
              </a>

              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white text-[#231A1E] flex items-center justify-center hover:bg-[#FCE7F0] transition-colors"
                aria-label="Follow RIRI's Closet on TikTok"
              >
                <TikTokIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Collection Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-serif font-bold text-white text-sm">Collection</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#D8C5CD]">
              <li>
                <a href="#shop" className="hover:text-[#F48FB1] transition-colors">
                  Denim Shorts (₦5,000)
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#F48FB1] transition-colors">
                  Lounge Shorts (₦5,000)
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#F48FB1] transition-colors">
                  Panty Shorts (₦2,500)
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#F48FB1] transition-colors">
                  Customer Lookbook
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Dispatch */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-serif font-bold text-white text-sm">Contact & Dispatch</h4>
            <div className="space-y-2 text-xs sm:text-sm text-[#D8C5CD]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F48FB1] shrink-0" />
                <span>{BRAND_LOCATION}</span>
              </div>
              <div className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
                    'Hello RIRI’s Closet!'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-2 hover:underline tabular-nums"
                >
                  WhatsApp: {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F48FB1] shrink-0" />
                <a
                  href={`tel:${WHATSAPP_DISPLAY_NUMBER}`}
                  className="hover:text-white underline-offset-2 hover:underline tabular-nums"
                >
                  Call: {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </div>
              <p className="text-[11px] text-[#B39CA6] pt-1">
                All orders are placed and confirmed on WhatsApp · Use promo code <strong className="text-white">RIRI10</strong> in your bag for 10% off.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B39CA6]">
          <span>© {currentYear} RIRI’s Closet. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-[#F48FB1] fill-[#F48FB1]" /> for women across Nigeria
          </span>
        </div>
      </div>
    </footer>
  );
};
