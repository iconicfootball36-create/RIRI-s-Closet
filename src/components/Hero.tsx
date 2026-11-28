import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Volume2, VolumeX, Play, Pause, MapPin } from 'lucide-react';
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
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const loadVideo = () => setShouldLoadVideo(true);
    const idleWindow = window.requestIdleCallback?.(loadVideo, { timeout: 1500 });
    const fallbackTimer = idleWindow === undefined ? window.setTimeout(loadVideo, 900) : undefined;

    return () => {
      if (idleWindow !== undefined) window.cancelIdleCallback?.(idleWindow);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const togglePlay = () => {
    if (!shouldLoadVideo) {
      setShouldLoadVideo(true);
      setIsPlaying(true);
      return;
    }
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!shouldLoadVideo) {
      setShouldLoadVideo(true);
      return;
    }
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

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

        {/* Main Hero Grid: Rose Campaign Card + Mannequin Video Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Left: Lush Rose-Pink Campaign Card (mirrors video's signature pink banner) */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F25C8E] via-[#DE3E77] to-[#B8285C] text-white p-5 sm:p-8 flex flex-col justify-between shadow-lg shadow-[#D9467A]/15 min-h-[220px] sm:min-h-[340px]">
            {/* Subtle warm highlight orb */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between gap-4 h-full">
              <div className="flex-1 space-y-2.5 sm:space-y-4 max-w-md">
                <p className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-white/85">
                  {slide.eyebrow}
                </p>

                <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight text-balance">
                  {slide.title}
                </h2>

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-3 sm:line-clamp-none">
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
                    className="hidden sm:inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-xs text-white text-xs sm:text-sm font-semibold px-4 py-2.5 sm:py-3 rounded-full border border-white/25 transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Mobile Campaign Visual Cutout inside Pink Banner */}
              <div className="w-28 h-36 sm:w-40 sm:h-52 lg:hidden shrink-0 rounded-2xl overflow-hidden border-2 border-white/30 shadow-lg bg-white/10">
                <img
                  src={slide.previewImage}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Carousel Indicators + Price Summary */}
            <div className="relative z-10 flex items-center justify-between pt-5 mt-2 border-t border-white/15">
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

          {/* Right: Live 360° Mannequin Showcase Video */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-[#231A1E] border border-[#F3E4E9] shadow-md aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[340px]">
            {!videoError ? (
              <video
                ref={videoRef}
                autoPlay={shouldLoadVideo}
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                poster="/shorts/short10.jpg"
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover"
                aria-label="RIRI’s Closet shorts mannequin video presentation"
              >
                {shouldLoadVideo && <source src="/mannequin.mp4" type="video/mp4" />}
              </video>
            ) : (
              <img
                src="/shorts/short10.jpg"
                alt="RIRI's Closet Showcase"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

            {/* Top Controls */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-white/90 bg-black/45 backdrop-blur-xs px-3 py-1 rounded-full">
                Mannequin 360°
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-xs text-white transition-colors cursor-pointer"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-xs text-white transition-colors cursor-pointer"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
              <div className="text-white">
                <p className="font-serif text-base sm:text-lg font-bold leading-tight">
                  Denim, Lounge & Panty Shorts
                </p>
                <p className="text-[11px] text-white/80 tabular-nums">
                  Ready to ship · Order via WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={onShopClick}
                className="bg-white/95 hover:bg-white text-[#231A1E] text-xs font-bold px-3.5 py-2 rounded-full transition-colors shrink-0 cursor-pointer"
              >
                View All
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
