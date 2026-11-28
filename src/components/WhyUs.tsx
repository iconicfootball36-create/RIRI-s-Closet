import React from 'react';
import { Palette, Layers, MessageSquare, CreditCard, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

export const WhyUs: React.FC = () => {
  const benefits = [
    {
      icon: Palette,
      title: 'Different Colors',
      description:
        'A wide selection of rich neutrals, soft pastels, and vibrant shades to match every outfit and mood.',
    },
    {
      icon: Layers,
      title: 'All Sizes Available',
      description:
        'Thoughtfully designed with flexible stretch and elastic comfort waistbands made to fit all body shapes and sizes.',
    },
    {
      icon: MessageSquare,
      title: 'Easy WhatsApp Ordering',
      description:
        `Order directly via chat on ${WHATSAPP_DISPLAY_NUMBER}. Fast, friendly customer service with zero complicated checkout forms.`,
    },
    {
      icon: CreditCard,
      title: 'Convenient Bank Transfer',
      description:
        'Simple, safe, and transparent payment via direct bank transfer with swift confirmation on WhatsApp.',
    },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-20 bg-[#F9F6F2] border-t border-b border-[#EAE2D6]">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1ECE4] border border-[#EAE2D6] text-[#C48B71] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C48B71]" />
            <span>Why RIRI’s Closet</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1A1A1A] tracking-tight">
            Why Shop With Us
          </h2>
          <p className="text-[#5A554F] text-sm sm:text-base mt-3 leading-relaxed">
            Everyday women’s shorts made effortless, accessible, and enjoyable to shop.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-[#EAE2D6] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F1ECE4] border border-[#EAE2D6] flex items-center justify-center text-[#C48B71] group-hover:scale-110 group-hover:bg-[#C48B71] group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A554F] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#EAE2D6] text-[10px] uppercase tracking-widest font-bold text-[#C48B71] flex items-center gap-1">
                  <span>RIRI’s Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
