'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Sparkles, Filter, AlertCircle, ShoppingBag } from 'lucide-react';
import { PRODUCTS, CATEGORIES, Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

function MenuCatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'All Non-Veg Pickles';

  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Non-Veg Pickles' ||
        activeCategory === 'All' ||
        product.category === activeCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        (product.teluguName && product.teluguName.toLowerCase().includes(query)) ||
        product.description.toLowerCase().includes(query) ||
        (product.meatType && product.meatType.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Menu Header Banner */}
      <div className="bg-gradient-to-r from-red-950 via-amber-900 to-red-900 text-amber-100 p-8 sm:p-10 rounded-3xl border border-amber-600 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-amber-800/80 text-amber-200 px-3.5 py-1 rounded-full text-xs font-bold border border-amber-600/40">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Freshly Handcrafted on Order by Pari in Nellore</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100">
            Nellore Non Veg Pickles Menu Catalog
          </h1>
          <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed font-sans">
            Browse our full selection of authentic homemade non-veg pickles: country chicken, tender mutton, fresh sea prawns, boneless fillets, crab, roasted keema, and Gongura specials.
          </p>

          {/* Freshness Disclaimer Badge */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-2 bg-amber-900/90 text-amber-300 text-xs px-3 py-1.5 rounded-xl border border-amber-600/60 font-semibold">
              <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>Notice: 100% Non-Veg Pickles • No old stock • Prepared fresh against your order.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-amber-100/70 p-4 rounded-2xl border border-amber-300 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-amber-800 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chicken, mutton, prawn, gongura..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-800 focus:outline-none text-amber-950 font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-amber-700 font-bold hover:text-amber-950"
            >
              Clear
            </button>
          )}
        </div>

        {/* Count indicator */}
        <div className="text-xs font-bold text-amber-950">
          Showing <span className="text-red-900 font-serif text-sm">{filteredProducts.length}</span> non-veg pickles
        </div>
      </div>

      {/* Category Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-amber-200">
        {CATEGORIES.map((cat) => {
          const isActive =
            activeCategory === cat ||
            (activeCategory === 'All' && cat === 'All Non-Veg Pickles');
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl font-serif text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-amber-950 text-amber-100 shadow-md scale-105'
                  : 'bg-white text-amber-950 border border-amber-300 hover:bg-amber-100'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-sans ${
                  isActive ? 'bg-amber-800 text-amber-200' : 'bg-amber-100 text-amber-900'
                }`}
              >
                {cat === 'All Non-Veg Pickles'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Catalog Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white rounded-2xl border border-amber-200 space-y-3">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-800">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-lg font-bold text-amber-950">No pickles match your search</h3>
          <p className="text-xs text-amber-800/80">
            Try adjusting your search query or switching to another category.
          </p>
          <button
            onClick={() => {
              setActiveCategory('All Non-Veg Pickles');
              setSearchQuery('');
            }}
            className="bg-amber-900 text-amber-100 font-bold text-xs px-4 py-2 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-amber-900 font-serif">
          Loading Nellore Non-Veg Pickles Catalog...
        </div>
      }
    >
      <MenuCatalogContent />
    </Suspense>
  );
}
