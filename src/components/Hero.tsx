import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { formatNaira, WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

interface HeroProps {
  onShopClick: () => void;
  onSelectCollection?: (collection: 'Lounge' | 'Panty Shorts') => void;
}

const CAMPAIGN_SLIDES = [
  {
    eyebrow: 'RIRI’S CLOSET · EKITI, NIGERIA',
    title: 'Your comfort, your style',
    subtitle: 'Shop Denim Shorts (₦5,000), Lounge Shorts (₦5,000) & Panty Shorts (₦2,500) in all sizes and vibrant shades.',
    ctaLabel: 'Shop Collection',
    previewImage: '/shorts/short10.jpg',
  },
  {
    eyebrow: '100% STRETCH COTTON · ALL SIZES',
    title: 'Everyday fit, zero stress',
    subtitle: 'Curve-contouring Roxy, Juicy & Nautica waistbands crafted for sleeping, lounging, and layering.',
    ctaLabel: 'Explore Panty Shorts',
    previewImage: '/shorts/short4.jpg',
  },
  {
    eyebrow: 'FAST DISPATCH · WHATSAPP & TRANSFER',
    title: 'Delivered to your door',
    subtitle: 'Order directly in seconds with instant WhatsApp confirmation and nationwide Nigerian delivery.',
    ctaLabel: 'Browse All Shorts',
    previewImage: '/product7.jpg',
  },
];

export const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = CAMPAIGN_SLIDES[activeSlide];

  return (
    <section id="hero" className="pt-4 sm:pt-8 pb-6 sm:pb-10 bg-[#FFF8FA]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Mobile App Greeting Row */}
        <div className="flex items-end justify-between gap-4 mb-4 sm:mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8A737D]">
              <MapPin className="w-3 h-3 text-[#D9467A]" />
              <span>Ekiti, Nigeria</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">₦2,500 – ₦5,000</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#231A1E] tracking-tight leading-tight mt-0.5 text-balance">
              Find your perfect shorts
            </h1>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
              'Hello RIRI’s Closet, I would like to place an order from your shorts collection!'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden inline-flex items-center gap-1.5 bg-[#231A1E] text-white text-xs font-semibold px-3.5 py-2 rounded-full whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 fill-[#25D366]" />
            <span>Chat</span>
          </a>
        </div>

        {/* Full-Width Rose Campaign Card with Ambient Video Background */}
        <div className="relative overflow-hidden rounded-3xl bg-[#231A1E] text-white p-5 sm:p-8 lg:p-10 flex flex-col justify-between shadow-lg shadow-[#D9467A]/15 min-h-[240px] sm:min-h-[340px]">
          {!videoError && (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={slide.previewImage}
              onError={() => setVideoError(true)}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02] pointer-events-none"
            >
              <source src="/mannequin.mp4" type="video/mp4" />
            </video>
          )}

          {/* High-contrast Rose & Charcoal Gradient Overlay */}
          <div
            className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${
              activeSlide === 2
                ? 'bg-gradient-to-br from-[#231A1E]/80 via-[#B8285C]/70 to-[#231A1E]/80'
                : 'bg-gradient-to-br from-[#E6407A]/85 via-[#C42B63]/78 to-[#231A1E]/80'
            }`}
          />

          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between gap-4 sm:gap-8 h-full">
            <div className="flex-1 space-y-2.5 sm:space-y-4 max-w-xl">
              <p className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-white/90">
                {slide.eyebrow}
              </p>

              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight text-balance drop-shadow-xs">
                {slide.title}
              </h2>

              <p className="text-xs sm:text-sm lg:text-base text-white/95 leading-relaxed line-clamp-3 sm:line-clamp-none max-w-lg">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onShopClick}
                  className="inline-flex items-center gap-2 bg-white text-[#231A1E] hover:bg-[#FFF0F5] text-xs sm:text-sm font-bold px-5 py-2.5 sm:py-3 rounded-full transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#D9467A]" />
                </button>

                <a
                  href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
                    'Hello RIRI’s Closet, I would like to order shorts!'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white text-xs sm:text-sm font-semibold px-4 py-2.5 sm:py-3 rounded-full border border-white/30 transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Visual Cutout inside Campaign Banner */}
            <div className="w-24 h-32 sm:w-40 sm:h-52 lg:w-48 lg:h-60 shrink-0 rounded-2xl overflow-hidden border-2 border-white/35 shadow-lg bg-white/10">
              <img
                src={slide.previewImage}
                alt={slide.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Carousel Indicators + Price Summary */}
          <div className="relative z-10 flex items-center justify-between pt-5 mt-3 border-t border-white/15">
            <div className="flex items-center gap-1.5">
              {CAMPAIGN_SLIDES.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-white/90 tabular-nums">
              All Sizes · {formatNaira(2500)} – {formatNaira(5000)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
