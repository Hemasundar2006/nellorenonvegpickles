'use client';

import React from 'react';
import Image from 'next/image';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    setIsCheckoutOpen,
  } = useCart();

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs">
      <div 
        className="absolute inset-0" 
        onClick={() => setIsCartOpen(false)} 
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 pointer-events-none">
        <div className="w-screen sm:max-w-md bg-amber-50 shadow-2xl flex flex-col border-l border-amber-300 pointer-events-auto">
          {/* Cart Header */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-red-950 to-amber-900 text-amber-100 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="font-serif text-lg font-bold">Your Order Cart</h2>
              <span className="bg-amber-800/80 text-amber-200 text-xs px-2 py-0.5 rounded-full font-sans font-semibold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-full text-amber-200 hover:bg-amber-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Freshness Banner */}
          <div className="bg-amber-100/90 px-4 py-2.5 border-b border-amber-200 text-xs text-amber-950 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 flex-shrink-0" />
            <span className="font-medium">
              Made Fresh to Order — Prepared fresh by Pari in Nellore upon receiving order.
            </span>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 px-4 space-y-3">
                <div className="w-16 h-16 bg-amber-200/60 rounded-full flex items-center justify-center mx-auto text-amber-800">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-base font-bold text-amber-950">Your cart is empty</h3>
                <p className="text-xs text-amber-800/80 max-w-xs mx-auto">
                  Explore our authentic Andhra pickles, dry meat, powders, and sweets to start ordering!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 bg-amber-900 hover:bg-amber-950 text-amber-100 text-xs font-bold py-2 px-5 rounded-full shadow-sm"
                >
                  Browse Menu Catalog
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedWeight}`}
                  className="bg-white p-3.5 rounded-xl border border-amber-200/90 shadow-xs flex gap-3 items-center"
                >
                  {/* Thumbnail */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-amber-100 flex-shrink-0 border border-amber-200">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-bold text-amber-950 truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[11px] text-amber-800 font-medium">
                      Weight: <span className="font-bold text-amber-900">{item.selectedWeight}</span>
                    </p>
                    <p className="text-xs font-extrabold text-red-950 mt-0.5">
                      ₹{item.unitPrice * item.quantity}{' '}
                      <span className="text-[10px] text-amber-700 font-normal">
                        (₹{item.unitPrice} / {item.selectedWeight})
                      </span>
                    </p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center bg-amber-100/80 rounded-md border border-amber-300 px-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedWeight, item.quantity - 1)
                          }
                          className="p-1 text-amber-900 hover:bg-amber-200 rounded"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-amber-950">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.selectedWeight, item.quantity + 1)
                          }
                          className="p-1 text-amber-900 hover:bg-amber-200 rounded"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedWeight)}
                        className="text-red-700 hover:text-red-900 p-1 transition-colors ml-auto"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-5 bg-amber-100/80 border-t border-amber-300 space-y-3">
              {/* Trust Badge */}
              <div className="flex items-center gap-2 text-[11px] text-emerald-900 bg-emerald-100/70 p-2 rounded-lg border border-emerald-300/60">
                <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Shock-Proof & Leak-Proof International Packing Guaranteed</span>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between items-center text-amber-950 pt-1">
                <span className="font-serif text-sm font-semibold">Estimated Subtotal:</span>
                <span className="font-serif text-xl font-extrabold text-red-950">₹{subtotal}</span>
              </div>

              <p className="text-[10px] text-amber-800 italic">
                * Shipping costs will be added during WhatsApp checkout based on destination (Domestic / Overseas).
              </p>

              {/* Checkout Button */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>Proceed to Shipping Address</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
