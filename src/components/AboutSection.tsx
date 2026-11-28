import React from 'react';
import { MapPin, Sparkles, Phone, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { WhatsAppIcon, TikTokIcon } from './Icons';
import { WHATSAPP_PHONE_NUMBER, WHATSAPP_DISPLAY_NUMBER, TIKTOK_URL, BRAND_LOCATION } from '../utils/whatsapp';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F9F6F2] relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Story & Information */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1ECE4] border border-[#EAE2D6] text-[#C48B71] text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#C48B71]" />
              <span>About The Brand</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#1A1A1A] tracking-tight leading-tight">
              About <span className="text-[#C48B71]">RIRI’s Closet</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#5A554F] leading-relaxed">
              <p>
                <strong className="text-[#1A1A1A] font-semibold">RIRI’s Closet</strong> is a Nigerian women's fashion brand dedicated to providing comfortable, flattering, and versatile shorts.
              </p>
              <p>
                Based in <strong className="text-[#1A1A1A] font-semibold">Ekiti, Nigeria</strong>, we specialize in high-comfort <strong className="text-[#1A1A1A] font-semibold">Lounge Shorts</strong> and seamless <strong className="text-[#1A1A1A] font-semibold">Panty Shorts</strong>. Our collection is curated with an emphasis on soft textures, breathable elasticity, rich colors, and inclusive sizing made for all body types.
              </p>
              <p>
                Every order is handled with direct, personalized care through WhatsApp to make your shopping journey simple, direct, and pleasant.
              </p>
            </div>

            {/* Fact Pills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#EAE2D6] shadow-xs">
                <div className="p-2.5 rounded-xl bg-[#F1ECE4] text-[#C48B71] border border-[#EAE2D6]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#8E867E] font-bold">
                    Location
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {BRAND_LOCATION}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#EAE2D6] shadow-xs">
                <div className="p-2.5 rounded-xl bg-[#F1ECE4] text-[#25D366] border border-[#EAE2D6]">
                  <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#8E867E] font-bold">
                    WhatsApp Line
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {WHATSAPP_DISPLAY_NUMBER}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
                  'Hello RIRI’s Closet, I would like to make an inquiry.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#333] text-white font-bold uppercase tracking-wider text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F1ECE4] text-[#1A1A1A] font-bold uppercase tracking-wider text-xs sm:text-sm px-5 py-3 rounded-full border border-[#EAE2D6] transition-all shadow-xs"
              >
                <TikTokIcon className="w-4 h-4" />
                <span>Follow on TikTok</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Brand Card */}
          <div className="lg:col-span-5 relative">
            <div className="bg-[#2D2A26] text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-[#3D3A36] relative overflow-hidden space-y-6">
              
              {/* Subtle background monogram */}
              <div className="absolute -bottom-10 -right-10 text-white/5 font-serif font-bold text-9xl pointer-events-none select-none">
                R
              </div>

              <Logo variant="light" size="lg" />

              <div className="h-px bg-white/15 w-full my-4" />

              <div className="space-y-4">
                <div className="text-[10px] uppercase tracking-widest text-[#C48B71] font-bold">
                  Brand Focus
                </div>
                <div className="space-y-2 text-sm text-stone-300">
                  <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                    <span>Products</span>
                    <span className="font-semibold text-white">Lounge & Panty Shorts</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                    <span>Prices</span>
                    <span className="font-bold text-[#C48B71]">₦2,500 - ₦5,000</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                    <span>Sizes</span>
                    <span className="font-semibold text-white">All Sizes (S - Free Fit)</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                    <span>Colors</span>
                    <span className="font-semibold text-white">Multiple Color Choices</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span>Payment</span>
                    <span className="font-semibold text-white">Bank Transfer</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs text-stone-400 italic">
                  "Designed for relaxed lounging, bedtime comfort, and effortless everyday wear."
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
