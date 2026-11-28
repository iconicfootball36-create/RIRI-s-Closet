/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Home, Grid2x2, ShoppingBag, Heart, Check } from 'lucide-react';
import { Product, ProductColor, OrderItem } from './types';
import { PRODUCTS } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShopSection } from './components/ShopSection';
import { SplashScreen } from './components/SplashScreen';

const CustomerGallery = lazy(() =>
  import('./components/CustomerGallery').then(({ CustomerGallery: Component }) => ({
    default: Component,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then(({ Footer: Component }) => ({
    default: Component,
  }))
);
const FloatingWhatsAppCTA = lazy(() =>
  import('./components/FloatingWhatsAppCTA').then(({ FloatingWhatsAppCTA: Component }) => ({
    default: Component,
  }))
);
const ProductModal = lazy(() =>
  import('./components/ProductModal').then(({ ProductModal: Component }) => ({
    default: Component,
  }))
);
const BagAndCheckoutDrawer = lazy(() =>
  import('./components/BagAndCheckoutDrawer').then(({ BagAndCheckoutDrawer: Component }) => ({
    default: Component,
  }))
);
const SavedAndOrdersModal = lazy(() =>
  import('./components/SavedAndOrdersModal').then(({ SavedAndOrdersModal: Component }) => ({
    default: Component,
  }))
);
const SizeGuideModal = lazy(() =>
  import('./components/SizeGuideModal').then(({ SizeGuideModal: Component }) => ({
    default: Component,
  }))
);

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProductColor, setSelectedProductColor] = useState<ProductColor | undefined>(
    undefined
  );
  const [selectedProductSize, setSelectedProductSize] = useState<string | undefined>(undefined);

  const [bagItems, setBagItems] = useState<OrderItem[]>(() => {
    try {
      const saved = localStorage.getItem('rc_bag');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('rc_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeNavTab, setActiveNavTab] = useState<'home' | 'shop'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastProductName, setToastProductName] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    try {
      localStorage.setItem('rc_bag', JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem('rc_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toastProductName) return;
    const t = window.setTimeout(() => setToastProductName(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastProductName]);

  const handleSelectProduct = (product: Product, color?: ProductColor, size?: string) => {
    setSelectedProduct(product);
    setSelectedProductColor(color || product.colors[0]);
    setSelectedProductSize(size || product.sizes[0]);
  };

  const handleAddToBag = (
    product: Product,
    selectedColor: ProductColor,
    selectedSize: string,
    quantity: number
  ) => {
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor.name === selectedColor.name &&
          item.selectedSize === selectedSize
      );

      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { product, selectedColor, selectedSize, quantity }];
    });
  };

  const handleQuickAdd = (product: Product, color: ProductColor, size: string) => {
    handleAddToBag(product, color, size, 1);
    setToastProductName(product.name);
  };

  const handleUpdateBagQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveBagItem(index);
      return;
    }
    setBagItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], quantity: newQty };
      return updated;
    });
  };

  const handleRemoveBagItem = (index: number) => {
    setBagItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const openSavedModal = () => {
    setIsSavedOpen(true);
  };

  const scrollToShop = () => {
    setActiveNavTab('shop');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToHome = () => {
    setActiveNavTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalBagItemCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFF8FA] text-[#231A1E] flex flex-col selection:bg-[#D9467A] selection:text-white">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Compact Mobile-First Top Bar */}
      <Navbar
        bagCount={totalBagItemCount}
        wishlistCount={savedProducts.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToShop}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenSaved={openSavedModal}
      />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onShopClick={scrollToShop} />

        <ShopSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={handleSelectProduct}
          onQuickAdd={handleQuickAdd}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />

        <Suspense fallback={null}>
          <CustomerGallery />
        </Suspense>
      </main>

      {/* Footer */}
      <Suspense fallback={null}>
        <Footer />
        <FloatingWhatsAppCTA />
      </Suspense>

      {/* Global Quick-Add Floating Toast (above mobile bottom dock) */}
      {toastProductName && !selectedProduct && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-80 z-40 px-4 py-3 rounded-2xl bg-[#231A1E] text-white flex items-center justify-between gap-3 shadow-xl border border-white/10">
          <div className="flex items-center gap-2 text-xs font-medium min-w-0">
            <Check className="w-4 h-4 text-[#25D366] shrink-0" />
            <span className="truncate">Added {toastProductName}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastProductName(null);
              setIsBagOpen(true);
            }}
            className="text-xs font-bold text-[#F48FB1] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Bag →
          </button>
        </div>
      )}

      {/* Mobile Floating Pill Bottom Navigation Dock (mirrors video) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 left-4 right-4 z-40 h-14 bg-[#231A1E]/95 backdrop-blur-md text-white rounded-full shadow-2xl border border-white/10 grid grid-cols-4 items-center px-2"
      >
        <button
          type="button"
          onClick={scrollToHome}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-full transition-colors cursor-pointer ${
            activeNavTab === 'home' ? 'text-[#F48FB1]' : 'text-white/75 hover:text-white'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] font-semibold leading-none">Home</span>
        </button>

        <button
          type="button"
          onClick={scrollToShop}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-full transition-colors cursor-pointer ${
            activeNavTab === 'shop' ? 'text-[#F48FB1]' : 'text-white/75 hover:text-white'
          }`}
        >
          <Grid2x2 className="w-4 h-4" />
          <span className="text-[10px] font-semibold leading-none">Shop</span>
        </button>

        <button
          type="button"
          onClick={() => setIsBagOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-full text-white/75 hover:text-white transition-colors cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" />
            {totalBagItemCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-[#D9467A] text-white text-[9px] font-bold min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center tabular-nums">
                {totalBagItemCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold leading-none">Bag</span>
        </button>

        <button
          type="button"
          onClick={() => openSavedModal()}
          className="relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-full text-white/75 hover:text-white transition-colors cursor-pointer"
        >
          <div className="relative">
            <Heart className="w-4 h-4" />
            {savedProducts.length > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-[#D9467A] text-white text-[9px] font-bold min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center tabular-nums">
                {savedProducts.length}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold leading-none">Saved</span>
        </button>
      </nav>

      {/* Modals & Drawers */}
      <Suspense fallback={null}>
        <ProductModal
          product={selectedProduct}
          initialColor={selectedProductColor}
          initialSize={selectedProductSize}
          isSaved={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
          onToggleSave={() => selectedProduct && handleToggleWishlist(selectedProduct.id)}
          onClose={() => setSelectedProduct(null)}
          onAddToBag={handleAddToBag}
          onOpenBag={() => setIsBagOpen(true)}
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        />

        <BagAndCheckoutDrawer
          isOpen={isBagOpen}
          items={bagItems}
          onClose={() => setIsBagOpen(false)}
          onUpdateQuantity={handleUpdateBagQuantity}
          onRemoveItem={handleRemoveBagItem}
          onClearBag={handleClearBag}
        />

        <SavedAndOrdersModal
          isOpen={isSavedOpen}
          savedProducts={savedProducts}
          onClose={() => setIsSavedOpen(false)}
          onSelectProduct={(p) => handleSelectProduct(p)}
          onRemoveSaved={handleToggleWishlist}
        />

        <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
      </Suspense>
    </div>
  );
}
