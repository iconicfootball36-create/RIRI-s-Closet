import React from 'react';
import { X, Check, HelpCircle } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sizeChart = [
    {
      size: 'Small (S)',
      ukSize: 'UK 6 - 8',
      waist: '24" - 27"',
      hips: '33" - 36"',
      fit: 'Fitted & snug',
    },
    {
      size: 'Medium (M)',
      ukSize: 'UK 10 - 12',
      waist: '28" - 31"',
      hips: '37" - 40"',
      fit: 'Comfortable stretch',
    },
    {
      size: 'Large (L)',
      ukSize: 'UK 14 - 16',
      waist: '32" - 35"',
      hips: '41" - 44"',
      fit: 'Relaxed easy fit',
    },
    {
      size: 'Extra Large (XL)',
      ukSize: 'UK 18 - 20',
      waist: '36" - 40"',
      hips: '45" - 49"',
      fit: 'Generous stretch',
    },
    {
      size: 'Free Size / All Sizes',
      ukSize: 'UK 8 - 18',
      waist: 'High Stretch Elastic',
      hips: 'Universal Flattering Fit',
      fit: 'Adapts to your curves',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto border border-[#F3E4E9]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#F3E4E9] flex items-center justify-between bg-[#FFF8FA]">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#D9467A]" />
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#231A1E]">
              Shorts Size & Fit Guide
            </h3>
          </div>
          <button
            onClick={onClose}
            type="button"
            aria-label="Close size guide"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-[#FCE7F0] text-[#231A1E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#6B5A62] leading-relaxed">
            Our Lounge Shorts and Panty Shorts feature elastic comfort waistbands with high-stretch ribbed and cotton fabrics engineered to fit diverse silhouettes comfortably.
          </p>

          {/* Table */}
          <div className="overflow-x-auto border border-[#F3E4E9] rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFF8FA] text-[#231A1E] font-bold border-b border-[#F3E4E9]">
                <tr>
                  <th className="p-3">Size</th>
                  <th className="p-3">Standard UK</th>
                  <th className="p-3">Hips (Approx)</th>
                  <th className="p-3">Fit Style</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3E4E9] text-[#231A1E] tabular-nums">
                {sizeChart.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FFF8FA]">
                    <td className="p-3 font-bold text-[#231A1E]">{row.size}</td>
                    <td className="p-3">{row.ukSize}</td>
                    <td className="p-3">{row.hips}</td>
                    <td className="p-3 text-[#D9467A] font-bold">{row.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3.5 bg-[#FFF8FA] rounded-2xl border border-[#F3E4E9] text-xs text-[#6B5A62] space-y-1">
            <div className="font-bold text-[#231A1E] flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#D9467A]" />
              <span>Unsure of your size?</span>
            </div>
            <p className="text-[#8A737D] text-[11px]">
              You can message RIRI’s Closet directly on WhatsApp with your height or standard trouser size, and we will recommend the best fit for you!
            </p>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
              'Hello RIRI’s Closet, I would like some advice on picking the right shorts size!'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-[#D9467A] hover:bg-[#C13467] text-white font-bold py-3 px-4 rounded-full text-xs sm:text-sm transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>Ask for Size Advice on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
