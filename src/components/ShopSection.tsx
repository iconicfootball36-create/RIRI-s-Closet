import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { Product, ProductColor, StyleCollection } from '../types';
import { PRODUCTS, STYLE_COLLECTIONS } from '../data/products';
import { ProductCard } from './ProductCard';
import { OrientedImage } from './OrientedImage';

interface ShopSectionProps {
  onSelectProduct: (product: Product, selectedColor?: ProductColor, selectedSize?: string) => void;
  onQuickAdd: (product: Product, selectedColor: ProductColor, selectedSize: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
}

type FilterKey = 'All' | 'Denim Shorts' | 'Lounge' | 'Panty Shorts' | 'New Arrivals' | 'Best Sellers';

interface FilterChip {
  key: FilterKey;
  label: string;
  priceHint?: string;
}

const FILTER_CHIPS: FilterChip[] = [
  { key: 'All', label: 'All' },
  { key: 'Denim Shorts', label: 'Denim Shorts', priceHint: '₦5,000' },
  { key: 'Lounge', label: 'Lounge', priceHint: '₦5,000' },
  { key: 'Panty Shorts', label: 'Panty Shorts', priceHint: '₦2,500' },
  { key: 'New Arrivals', label: 'New Arrivals' },
  { key: 'Best Sellers', label: 'Best Sellers' },
];

export const ShopSection: React.FC<ShopSectionProps> = ({
  onSelectProduct,
  onQuickAdd,
  wishlistIds,
  onToggleWishlist,
}) => {
  const [selectedStyle, setSelectedStyle] = useState<StyleCollection>('All');
  const [selectedCategory, setSelectedCategory] = useState<FilterKey>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const matchesFilter = (product: Product, filter: FilterKey) => {
    switch (filter) {
      case 'Denim Shorts':
        return product.category === 'Denim Shorts';
      case 'Lounge':
        return product.category === 'Lounge Shorts';
      case 'Panty Shorts':
        return product.category === 'Panty Shorts';
      case 'New Arrivals':
        return Boolean(product.isNew);
      case 'Best Sellers':
        return Boolean(product.isBestSeller);
      default:
        return true;
    }
  };

  const chipCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      All: PRODUCTS.length,
      'Denim Shorts': 0,
      Lounge: 0,
      'Panty Shorts': 0,
      'New Arrivals': 0,
      'Best Sellers': 0,
    };

    PRODUCTS.forEach((product) => {
      if (product.category === 'Denim Shorts') counts['Denim Shorts'] += 1;
      if (product.category === 'Lounge Shorts') counts.Lounge += 1;
      if (product.category === 'Panty Shorts') counts['Panty Shorts'] += 1;
      if (product.isNew) counts['New Arrivals'] += 1;
      if (product.isBestSeller) counts['Best Sellers'] += 1;
    });

    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesStyle = selectedStyle === 'All' || product.styleTag === selectedStyle;
      const matchesCategory = matchesFilter(product, selectedCategory);
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.styleTag?.toLowerCase().includes(query) ?? false) ||
        product.description.toLowerCase().includes(query) ||
        product.fabric.toLowerCase().includes(query) ||
        (product.badge?.toLowerCase().includes(query) ?? false) ||
        product.colors.some((c) => c.name.toLowerCase().includes(query));
      return matchesStyle && matchesCategory && matchesSearch;
    });
  }, [selectedStyle, selectedCategory, searchQuery]);

  const resetAllFilters = () => {
    setSelectedStyle('All');
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const hasActiveFilter =
    selectedStyle !== 'All' || selectedCategory !== 'All' || searchQuery.trim() !== '';

  return (
    <section id="shop" className="py-6 sm:py-10 bg-[#FFF8FA]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-6 sm:space-y-8">
        {/* Search Bar */}
        <div className="relative" role="search">
          <Search className="w-4 h-4 text-[#9D8590] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            inputMode="search"
            aria-label="Search shorts by name or category"
            placeholder="Search by name or category (e.g. Denim Shorts, Lounge, Roxy, Bratz)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchQuery) {
                setSearchQuery('');
              }
            }}
            className="w-full bg-white border border-[#F3E4E9] rounded-full pl-11 pr-10 py-3 text-sm text-[#231A1E] placeholder-[#9D8590] shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#D9467A]/40 focus:border-[#D9467A] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#9D8590] hover:text-[#231A1E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Shop by Style Story Strip (mirrors mobile app reference) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#231A1E]">
              Shop by style
            </h2>
            {selectedStyle !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedStyle('All')}
                className="text-xs font-semibold text-[#D9467A] hover:underline cursor-pointer"
              >
                See all
              </button>
            )}
          </div>

          <div className="flex items-center gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar pb-1">
            {STYLE_COLLECTIONS.map((style) => {
              const isSelected = selectedStyle === style.key;
              return (
                <button
                  key={style.key}
                  type="button"
                  onClick={() => setSelectedStyle(style.key)}
                  aria-pressed={isSelected}
                  className="flex flex-col items-center gap-1.5 shrink-0 group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full p-[2.5px] transition-all ${
                      isSelected
                        ? 'bg-gradient-to-tr from-[#D9467A] to-[#F48FB1] scale-105 shadow-md shadow-[#D9467A]/20'
                        : 'bg-[#F3E4E9] group-hover:bg-[#E5C5D2]'
                    }`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-white p-[2px]">
                      <OrientedImage
                        src={style.image}
                        alt={style.label}
                        rotateDeg={style.rotateDeg}
                        className="w-full h-full rounded-full"
                      />
                    </div>
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs whitespace-nowrap transition-colors ${
                      isSelected ? 'font-bold text-[#D9467A]' : 'font-medium text-[#6B5A62]'
                    }`}
                  >
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Collection Filter Chips + Header */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#231A1E]">
                {selectedStyle === 'All' ? 'New Arrivals & Signatures' : `${selectedStyle} Collection`}
              </h2>
              <p className="text-xs text-[#8A737D] mt-0.5 tabular-nums">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'pair' : 'pairs'} available · Tap any card for Front & Back views, 360° & sizes
              </p>
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#D9467A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset all
              </button>
            )}
          </div>

          {/* Interactive Category Filter Chips */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            role="group"
            aria-label="Filter shorts by collection"
          >
            {FILTER_CHIPS.map((chip) => {
              const isActive = selectedCategory === chip.key;
              const count = chipCounts[chip.key];
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(chip.key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#231A1E] text-white shadow-xs'
                      : 'bg-white text-[#6B5A62] border border-[#F3E4E9] hover:border-[#D9467A]/40 hover:text-[#231A1E]'
                  }`}
                >
                  <span>{chip.label}</span>
                  {chip.priceHint && (
                    <span className={`text-[11px] tabular-nums ${isActive ? 'text-white/80' : 'text-[#9D8590]'}`}>
                      · {chip.priceHint}
                    </span>
                  )}
                  <span
                    className={`ml-0.5 text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-[#D9467A] text-white' : 'bg-[#FFF0F5] text-[#8A737D]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Mobile App Grid (expands cleanly on tablet & desktop) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={wishlistIds.includes(product.id)}
                onToggleSave={() => onToggleWishlist(product.id)}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-14 bg-white rounded-3xl border border-[#F3E4E9] px-6">
            <p className="font-serif text-lg font-bold text-[#231A1E]">No shorts match this filter</p>
            <p className="text-xs sm:text-sm text-[#8A737D] mt-1">
              Try clearing your search or switching back to all styles.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 bg-[#D9467A] hover:bg-[#C13467] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Show all shorts
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
