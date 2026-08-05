'use client';

import React from 'react';
import { ShieldCheck, Globe, Star, Heart, Leaf } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: <Globe className="w-6 h-6 text-amber-600" />,
      title: 'Worldwide International Shipping',
      desc: '3-Layer Leak-proof & shock-proof vacuum sealed packaging for long shelf life overseas.',
    },
    {
      icon: <Heart className="w-6 h-6 text-red-600" />,
      title: '100% Authentic Homemade',
      desc: 'Handcrafted by Pari using traditional Nellore family recipes passed down for generations.',
    },
    {
      icon: <Leaf className="w-6 h-6 text-emerald-600" />,
      title: 'Zero Preservatives & Chemicals',
      desc: 'Only pure cold-pressed sesame oil, fresh ground spices, and natural sea salt used.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-amber-700" />,
      title: 'Freshly Prepared Against Order',
      desc: 'No ready stock stored — every single jar is freshly made upon receiving your request.',
    },
    {
      icon: <Star className="w-6 h-6 text-amber-500 fill-amber-500" />,
      title: '5.0 ⭐ Rated Business',
      desc: 'Loved by 74+ verified Google reviewers across India, USA, Europe & Middle East.',
    },
  ];

  return (
    <section className="bg-amber-100/60 border-y border-amber-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className="bg-amber-50/90 p-5 rounded-2xl border border-amber-300/80 shadow-sm text-center flex flex-col items-center hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-amber-200/80 flex items-center justify-center mb-3">
                {badge.icon}
              </div>
              <h4 className="font-serif font-bold text-sm text-amber-950 mb-1 leading-snug">
                {badge.title}
              </h4>
              <p className="text-xs text-amber-900/80 font-sans leading-relaxed">
                {badge.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
