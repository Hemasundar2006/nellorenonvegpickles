'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn, Play, Camera, Sparkles } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Meat Preparation' | 'Packed Jars' | 'Unboxing' | 'Spices & Marinade';
  image: string;
  caption: string;
}

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g-1',
      title: 'Spicy Chicken & Prawn Pickle Preparation',
      category: 'Meat Preparation',
      image: '/images/hero_spicy_pickles.png',
      caption: 'Country chicken and fresh sea prawns marinating in cold-pressed sesame oil and hand-ground Guntur chillies in Nellore kitchen.',
    },
    {
      id: 'g-2',
      title: 'Leak-Proof International Pickle Jars',
      category: 'Packed Jars',
      image: '/images/pickle_jars_packing.png',
      caption: 'Freshly packed glass jars with airtight seal labels, ready for international express dispatch to USA & UK.',
    },
    {
      id: 'g-3',
      title: 'Grass-Fed Mutton & Boneless Roasting',
      category: 'Meat Preparation',
      image: '/images/hero_spicy_pickles.png',
      caption: 'Tender mutton boneless cubes slow-cooked with fresh ginger, garlic, cloves, and stone-ground spices.',
    },
    {
      id: 'g-4',
      title: 'Stone-Ground Spices & Cold-Pressed Gingelly Oil',
      category: 'Spices & Marinade',
      image: '/images/ghee_chilli_powders.png',
      caption: 'Pure sun-dried red chillies and whole spices roasted and ground traditionally in Nellore.',
    },
    {
      id: 'g-5',
      title: 'International Customer Unboxing Box',
      category: 'Unboxing',
      image: '/images/pickle_jars_packing.png',
      caption: 'Shock-proof bubble-wrapped shipping carton delivered intact to a customer address in Dallas, Texas.',
    },
    {
      id: 'g-6',
      title: 'Nellore Fresh Sea Prawns & Crab Marinade',
      category: 'Meat Preparation',
      image: '/images/hero_spicy_pickles.png',
      caption: 'Crisp fried sea prawns and succulent crab tossed in fiery tangy Gongura pickle masala.',
    },
  ];

  const categories = ['All', 'Meat Preparation', 'Packed Jars', 'Unboxing', 'Spices & Marinade'];

  const filteredItems = activeTab === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-950 via-amber-900 to-red-900 text-amber-100 p-8 sm:p-10 rounded-3xl border border-amber-600 shadow-xl text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-amber-800/80 text-amber-200 px-3.5 py-1 rounded-full text-xs font-bold border border-amber-600/40 mx-auto">
          <Camera className="w-3.5 h-3.5 text-amber-400" />
          <span>Authentic Kitchen & Dispatch Photos</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-100">
          Nellore Non-Veg Pickles Craftsmanship Gallery
        </h1>
        <p className="text-xs sm:text-sm text-amber-200/90 max-w-2xl mx-auto font-sans">
          Take a look behind the scenes at our non-veg pickle preparation, meat frying, hygienic glass jar sealing, and international unboxing shipments.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-amber-200">
        {categories.map((cat) => {
          const isActive = activeTab === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl font-serif text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-950 text-amber-100 shadow-md scale-105'
                  : 'bg-white text-amber-950 border border-amber-300 hover:bg-amber-100'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedImage(item)}
            className="group relative bg-white rounded-2xl overflow-hidden border border-amber-200 shadow-md hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <div className="relative h-64 w-full bg-amber-100 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 right-3 bg-black/60 p-2 rounded-full text-white backdrop-blur-xs group-hover:bg-amber-900 transition-colors">
                <ZoomIn className="w-4 h-4" />
              </div>

              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-800/90 px-2 py-0.5 rounded text-amber-200">
                  {item.category}
                </span>
                <h3 className="font-serif font-bold text-base mt-1 text-amber-100">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="p-4">
              <p className="text-xs text-amber-950/80 leading-relaxed font-sans line-clamp-2">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full bg-amber-950 rounded-3xl overflow-hidden border border-amber-700 shadow-2xl text-amber-100">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-red-800 text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-80 sm:h-96 w-full">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            <div className="p-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {selectedImage.category}
              </span>
              <h3 className="font-serif text-2xl font-bold text-amber-100">
                {selectedImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed font-sans">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
