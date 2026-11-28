import React from 'react';
import { Heart, ShoppingBag, Search, ArrowRight, X } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

interface NavbarProps {
  bagCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onOpenBag: () => void;
  onOpenSaved: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenBag,
  onOpenSaved,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8FA]/95 backdrop-blur-md border-b border-[#F5E1E9]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-3 space-y-3">
        {/* Top Row: Brand Lockup + Desktop Nav + Blush Action Circles */}
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Left: Circular Logo | Divider | Riri's Closet + CUTE SHORTS · COZY VIBEZ */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF3E78] rounded-2xl"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full p-[2px] border-[1.5px] border-[#F2B5CB] bg-white shrink-0 shadow-2xs">
              <img
                src="/logo.jpg"
                alt="Riri’s Closet"
                className="w-full h-full rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <span className="w-px h-8 bg-[#ECC5D4] shrink-0" aria-hidden="true" />

            <div className="min-w-0">
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#231A1E] leading-none truncate">
                Riri’s Closet
              </span>
              <span className="block text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] uppercase text-[#DF3E78] mt-1 truncate">
                CUTE SHORTS · COZY VIBEZ
              </span>
            </div>
          </a>

          {/* Center Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#6B5A62]">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#DF3E78] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('shop')}
              className="hover:text-[#DF3E78] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('reviews')}
              className="hover:text-[#DF3E78] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lookbook
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
                'Hello RIRI’s Closet, I would like to place an order!'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DF3E78] transition-colors whitespace-nowrap shrink-0"
            >
              Order on WhatsApp
            </a>
          </nav>

          {/* Right: Blush Circular Heart & Bag Icons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSaved}
              className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#FCEAF1] hover:bg-[#FADBE7] border border-[#F7D3E1] text-[#231A1E] transition-colors cursor-pointer"
              aria-label="Open saved shorts"
              title="Saved shorts"
            >
              <Heart
                className={`w-[18px] h-[18px] ${
                  wishlistCount > 0 ? 'fill-[#DF3E78] text-[#DF3E78]' : 'text-[#231A1E]'
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#DF3E78] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#FCEAF1] hover:bg-[#FADBE7] border border-[#F7D3E1] text-[#231A1E] transition-colors cursor-pointer"
              aria-label="Open my bag"
              title="My Bag"
            >
              <ShoppingBag className="w-[18px] h-[18px] text-[#231A1E]" />
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#DF3E78] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums shadow-xs">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Row: Pill Search Bar with Rose-Pink Submit Circle */}
        <form
          onSubmit={handleSubmit}
          role="search"
          className="flex items-center gap-2 bg-white border border-[#F2DAE4] rounded-full p-1 pl-4 shadow-2xs focus-within:ring-2 focus-within:ring-[#DF3E78]/30 focus-within:border-[#DF3E78] transition-all"
        >
          <Search className="w-4 h-4 text-[#231A1E] shrink-0 pointer-events-none" />
          <input
            type="text"
            inputMode="search"
            aria-label="Search for shorts"
            placeholder="Search for shorts..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchQuery) {
                onSearchChange('');
              }
            }}
            className="flex-1 min-w-0 bg-transparent py-1.5 text-sm text-[#231A1E] placeholder-[#8A737D] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="p-1.5 rounded-full text-[#9D8590] hover:text-[#231A1E] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            aria-label="Search shorts"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DF3E78] hover:bg-[#C62E66] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-xs"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
};
