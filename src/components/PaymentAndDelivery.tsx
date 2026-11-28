import React from 'react';
import { CreditCard, Truck, MapPin, CheckCircle, MessageSquare, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { BRAND_LOCATION, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

export const PaymentAndDelivery: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Select Shorts & Size',
      desc: 'Browse our Lounge Shorts (₦5,000) or Panty Shorts (₦2,500), pick your desired colors and size.',
    },
    {
      step: '02',
      title: 'Send Order on WhatsApp',
      desc: `Click the order button to message RIRI’s Closet directly on ${WHATSAPP_DISPLAY_NUMBER}.`,
    },
    {
      step: '03',
      title: 'Bank Transfer Payment',
      desc: 'Receive official bank account details on WhatsApp, transfer, and confirm your payment.',
    },
    {
      step: '04',
      title: 'Fast Dispatch & Delivery',
      desc: 'Your shorts are prepared and dispatched safely to your address in Ekiti or nationwide.',
    },
  ];

  return (
    <section
      id="payment-delivery"
      className="py-16 sm:py-20 lg:py-24 bg-[#F9F6F2] border-t border-[#EAE2D6]"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1ECE4] border border-[#EAE2D6] text-[#C48B71] text-xs font-bold uppercase tracking-widest mb-3">
            <CreditCard className="w-3.5 h-3.5 text-[#C48B71]" />
            <span>Ordering Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#1A1A1A] tracking-tight">
            Payment & Delivery
          </h2>
          <p className="text-[#5A554F] text-sm sm:text-base mt-3 leading-relaxed">
            Straightforward ordering with no hidden fees or complicated checkout forms.
          </p>
        </div>

        {/* 2 Main Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-14">
          
          {/* Payment Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D6] shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F1ECE4] text-[#C48B71] flex items-center justify-center border border-[#EAE2D6]">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
              Payment via Bank Transfer
            </h3>
            <p className="text-sm text-[#5A554F] leading-relaxed">
              To keep our ordering fast and direct, all payments are made through <strong>Bank Transfer</strong>.
            </p>
            <div className="p-4 rounded-2xl bg-[#F9F6F2] border border-[#EAE2D6] space-y-2 text-xs sm:text-sm text-[#2D2A26]">
              <div className="flex items-center gap-2 font-bold text-[#1A1A1A]">
                <CheckCircle className="w-4 h-4 text-[#25D366]" />
                <span>Payment via bank transfer. Details will be provided through WhatsApp.</span>
              </div>
              <p className="text-xs text-[#5A554F]">
                Once you select your items and send your order, you will receive our verified account details on WhatsApp for immediate transfer and instant order confirmation.
              </p>
            </div>
          </div>

          {/* Delivery & Location Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D6] shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F1ECE4] text-[#25D366] flex items-center justify-center border border-[#EAE2D6]">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
              Location & Delivery Confirmation
            </h3>
            <p className="text-sm text-[#5A554F] leading-relaxed">
              We are proudly based in <strong className="text-[#1A1A1A]">{BRAND_LOCATION}</strong> and ship across Nigeria.
            </p>
            <div className="p-4 rounded-2xl bg-[#F9F6F2] border border-[#EAE2D6] space-y-2 text-xs sm:text-sm text-[#2D2A26]">
              <div className="flex items-center gap-2 font-bold text-[#1A1A1A]">
                <MapPin className="w-4 h-4 text-[#C48B71]" />
                <span>Delivery details are confirmed when you place your order on WhatsApp.</span>
              </div>
              <p className="text-xs text-[#5A554F]">
                Simply let us know your city or delivery address during your WhatsApp chat, and we will confirm the fastest dispatch method and delivery arrangement with you.
              </p>
            </div>
          </div>

        </div>

        {/* 4 Step Process */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#EAE2D6] shadow-sm">
          <h4 className="font-serif text-xl font-bold text-[#1A1A1A] mb-6 text-center sm:text-left">
            How It Works (4 Simple Steps)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st) => (
              <div key={st.step} className="space-y-2 relative">
                <span className="text-2xl font-serif font-bold text-[#C48B71]">
                  {st.step}
                </span>
                <h5 className="font-bold text-sm sm:text-base text-[#1A1A1A]">
                  {st.title}
                </h5>
                <p className="text-xs text-[#5A554F] leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
