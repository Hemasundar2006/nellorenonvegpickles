'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, Check, Sparkles, Flame } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const availableWeights = Object.keys(product.prices);
  const [selectedWeight, setSelectedWeight] = useState<string>(
    availableWeights.includes(product.defaultWeight) ? product.defaultWeight : availableWeights[0]
  );

  const [added, setAdded] = useState(false);

  const currentPrice =
    (product.prices as Record<string, number>)[selectedWeight] ||
    Object.values(product.prices)[0] ||
    300;

  const handleAdd = () => {
    addToCart(product, selectedWeight, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="group bg-white rounded-2xl border border-amber-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full transform hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 w-full bg-amber-100 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="bg-gradient-to-r from-red-700 to-amber-700 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
              <Flame className="w-3 h-3 fill-amber-300 text-amber-300" /> Bestseller
            </span>
          )}
          {product.madeToOrder && (
            <span className="bg-amber-900/95 text-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-500/50 backdrop-blur-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" /> Made to Order
            </span>
          )}
        </div>

        {/* Category Tag */}
        <div className="absolute bottom-2 left-3 z-10">
          <span className="bg-amber-100/90 text-amber-950 font-sans text-[11px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif font-bold text-base md:text-lg text-amber-950 group-hover:text-red-900 transition-colors leading-tight">
              {product.name}
            </h3>
          </div>
          {product.teluguName && (
            <p className="text-xs text-amber-800 font-serif font-medium mt-0.5">
              {product.teluguName}
            </p>
          )}
          <p className="text-xs text-amber-900/75 mt-1.5 line-clamp-2 font-sans leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Weight Selector & Price */}
        <div className="pt-2 border-t border-amber-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-900">Select Weight:</span>
            <div className="flex flex-wrap gap-1">
              {availableWeights.map((weight) => (
                <button
                  key={weight}
                  onClick={() => setSelectedWeight(weight)}
                  className={`text-[11px] px-2 py-1 rounded-md font-bold transition-all ${
                    selectedWeight === weight
                      ? 'bg-amber-900 text-amber-100 shadow-xs'
                      : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                  }`}
                >
                  {weight}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="text-[10px] text-amber-700 block uppercase font-bold tracking-wide">
                Price ({selectedWeight})
              </span>
              <span className="font-serif text-xl font-extrabold text-red-950">
                ₹{currentPrice}
              </span>
            </div>

            <button
              onClick={handleAdd}
              disabled={added}
              className={`px-4 py-2.5 rounded-xl font-sans text-xs font-bold shadow-md transition-all flex items-center gap-1.5 ${
                added
                  ? 'bg-emerald-700 text-white'
                  : 'bg-amber-900 hover:bg-amber-950 text-amber-100 active:scale-95'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
