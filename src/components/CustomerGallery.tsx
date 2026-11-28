import React, { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { CUSTOMER_SHOWCASE } from '../data/reviews';
import { CustomerReview } from '../types';
import { WhatsAppIcon } from './Icons';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

const LazyGalleryVideo: React.FC<{ item: CustomerReview }> = ({ item }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={isNearViewport ? item.videoUrl : undefined}
      muted
      autoPlay={isNearViewport}
      loop
      playsInline
      preload="none"
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      aria-label={item.caption}
    />
  );
};

export const CustomerGallery: React.FC = () => {
  const [activeMedia, setActiveMedia] = useState<CustomerReview | null>(null);

  return (
    <section id="reviews" className="py-10 sm:py-16 bg-[#FFF8FA] border-t border-[#F3E4E9]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#D9467A]">Real Fit & Styling</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#231A1E] mt-0.5">
              Customer Lookbook
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8A737D] max-w-md">
            See real women wearing RIRI’s Closet lounge and panty shorts across Nigeria.
          </p>
        </div>

        {/* Mobile horizontal snap strip / Desktop 6-column lookbook */}
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar pb-1">
          {CUSTOMER_SHOWCASE.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMedia(item)}
              type="button"
              aria-label={`${item.isVideo ? 'Watch' : 'View'} ${item.caption}`}
              className="group relative w-40 sm:w-auto shrink-0 aspect-[3/4] rounded-2xl overflow-hidden bg-[#FBF4F6] border border-[#F3E4E9] cursor-pointer shadow-2xs hover:shadow-md transition-all"
            >
              {item.isVideo && item.videoUrl ? (
                <LazyGalleryVideo item={item} />
              ) : (
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              )}

              {item.isVideo && (
                <span className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#231A1E]/70 backdrop-blur-xs text-white">
                  <Play className="w-3 h-3 fill-white" />
                </span>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left text-white">
                <p className="text-[11px] font-semibold leading-tight line-clamp-2">
                  {item.caption}
                </p>
                <span className="text-[10px] text-[#F48FB1] font-semibold mt-0.5 block">
                  {item.isVideo ? 'Watch →' : 'View →'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="fixed inset-0" onClick={() => setActiveMedia(null)} />
          <div
            className="relative bg-white rounded-3xl overflow-hidden max-w-md w-full z-10 border border-[#F3E4E9] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={activeMedia.caption}
          >
            <button
              onClick={() => setActiveMedia(null)}
              type="button"
              aria-label="Close customer media preview"
              className="absolute top-3 right-3 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-black/60 text-white z-20 hover:bg-black/80 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[3/4] bg-[#231A1E]">
              {activeMedia.isVideo && activeMedia.videoUrl ? (
                <video
                  src={activeMedia.videoUrl}
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={activeMedia.image}
                  alt={activeMedia.caption}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            <div className="p-5 space-y-3 bg-[#FFF8FA]">
              <p className="text-xs font-semibold text-[#D9467A]">
                Customer Spotlight · {activeMedia.categoryTag}
              </p>
              <h4 className="font-serif font-bold text-lg text-[#231A1E]">
                {activeMedia.caption}
              </h4>
              <a
                href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
                  `Hello RIRI’s Closet, I saw "${activeMedia.caption}" in your lookbook and would like to order one!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-[#D9467A] hover:bg-[#C13467] text-white font-bold py-3 px-4 rounded-full text-xs sm:text-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Order This Style on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
