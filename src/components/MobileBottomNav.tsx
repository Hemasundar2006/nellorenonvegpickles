'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, UtensilsCrossed, Phone, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const { totalItemCount, setIsCartOpen } = useCart();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-amber-950/95 backdrop-blur-lg border-t border-amber-800/80 px-2 py-2 shadow-2xl safe-area-bottom">
      <div className="grid grid-cols-4 items-center justify-around gap-1 max-w-md mx-auto">
        {/* Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            pathname === '/'
              ? 'text-amber-300 font-bold bg-amber-900/60'
              : 'text-amber-200/80 hover:text-amber-100'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Home</span>
        </Link>

        {/* Menu */}
        <Link
          href="/menu"
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all ${
            pathname === '/menu'
              ? 'text-amber-300 font-bold bg-amber-900/60'
              : 'text-amber-200/80 hover:text-amber-100'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5 mb-0.5" />
          <span className="text-[10px]">Menu</span>
        </Link>

        {/* WhatsApp Order */}
        <a
          href="https://wa.me/919052421707?text=Hi%20Pari,%20I%20want%20to%20order%20Nellore%20Non%20Veg%20Pickles"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 rounded-xl text-emerald-400 hover:text-emerald-300 transition-all font-semibold"
        >
          <div className="bg-emerald-600 text-white p-1 rounded-full shadow-sm mb-0.5">
            <Phone className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="text-[10px]">WhatsApp</span>
        </a>

        {/* Cart Trigger */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1 rounded-xl text-amber-200/90 hover:text-amber-100 transition-all relative"
          aria-label="Open Shopping Cart"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-0.5" />
            {totalItemCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-red-600 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-amber-950 shadow-sm animate-pulse">
                {totalItemCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">Cart</span>
        </button>
      </div>
    </div>
  );
};
