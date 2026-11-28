import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

interface NavbarProps {
  bagCount: number;
  wishlistCount: number;
  onOpenBag: () => void;
  onOpenSaved: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  wishlistCount,
  onOpenBag,
  onOpenSaved,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 h-14 sm:h-16 bg-[#FFF8FA]/90 backdrop-blur-md border-b border-[#F3E4E9]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl h-full flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9467A] rounded-full"
        >
          <img
            src="/logo.jpg"
            alt="RIRI’s Closet"
            className="w-8 h-8 rounded-full object-cover border border-[#E8CDD7]"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#231A1E] whitespace-nowrap">
            RIRI’s Closet
          </span>
        </a>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B5A62]">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:text-[#D9467A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('shop')}
            className="hover:text-[#D9467A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('reviews')}
            className="hover:text-[#D9467A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lookbook
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
              'Hello RIRI’s Closet, I would like to place an order!'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#D9467A] transition-colors whitespace-nowrap shrink-0"
          >
            Order on WhatsApp
          </a>
        </nav>

        {/* Zone 3: Action Cluster */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Wishlist Trigger */}
          <button
            type="button"
            onClick={onOpenSaved}
            className="relative min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white border border-[#F3E4E9] text-[#231A1E] hover:border-[#D9467A]/40 transition-colors cursor-pointer"
            aria-label="Open saved shorts"
            title="Saved shorts"
          >
            <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-[#D9467A] text-[#D9467A]' : 'text-[#6B5A62]'}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D9467A] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* My Bag Trigger */}
          <button
            type="button"
            onClick={onOpenBag}
            className="relative min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white border border-[#F3E4E9] text-[#231A1E] hover:border-[#D9467A]/40 transition-colors cursor-pointer"
            aria-label="Open my bag"
            title="My Bag"
          >
            <ShoppingBag className="w-4 h-4 text-[#231A1E]" />
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#231A1E] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums">
                {bagCount}
              </span>
            )}
          </button>

          {/* Primary WhatsApp CTA (Desktop) */}
          <a
            href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
              "Hello RIRI’s Closet, I'm browsing your store and would like to order shorts!"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#D9467A] hover:bg-[#C13467] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 fill-white" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
