'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Heart, Sparkles, Award, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { TrustBadges } from '@/components/TrustBadges';

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-amber-950 via-red-950 to-amber-900 text-amber-100 py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-600">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="bg-amber-800 text-amber-200 text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
            Our Roots & Heritage
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-200 leading-tight">
            The Story of Nellore Non Veg Pickles
          </h1>
          <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Bringing authentic, non-chemical, grandmother-style Nellore homemade non-veg pickles and coastal delicacies to homes across India and around the globe.
          </p>
        </div>
      </section>

      {/* Main Story Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden border-2 border-amber-300 shadow-2xl">
              <Image
                src="/images/pickle_jars_packing.png"
                alt="Pari Kitchen Preparation"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white p-3 bg-amber-950/80 rounded-xl backdrop-blur-xs border border-amber-600/40">
                <p className="font-serif font-bold text-sm text-amber-200">Owner & Founder: Pari</p>
                <p className="text-xs text-amber-300">RamNagar 3rd Street, Nellore, Andhra Pradesh</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-amber-200 text-amber-950 text-xs font-bold px-3 py-1 rounded-full">
              <Heart className="w-3.5 h-3.5 text-red-700 fill-red-700" />
              <span>Crafted with Authentic Family Tradition</span>
            </div>
            
            <h2 className="font-serif text-3xl font-extrabold text-amber-950 leading-tight">
              Preserving Authentic Nellore Meat Pickling Craftsmanship
            </h2>

            <p className="text-xs sm:text-sm text-amber-900/85 leading-relaxed font-sans">
              Founded in Nellore by <strong>Pari</strong>, <strong>Nellore Non Veg Pickles</strong> began as a passion to share true Andhra homemade warmth with families longing for authentic non-veg pickle taste.
            </p>

            <p className="text-xs sm:text-sm text-amber-900/85 leading-relaxed font-sans">
              Unlike commercial factory brands that rely on artificial acidity regulators, synthetic vinegar, or chemical preservatives, every single recipe at Nellore Non Veg Pickles is made using <strong>100% natural ingredients</strong>: sun-dried Guntur chillies, fresh farm turmeric, roasted coriander, stone-ground ginger garlic, and pure cold-pressed sesame oil.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-amber-100/70 p-4 rounded-xl border border-amber-300">
                <h4 className="font-serif font-bold text-sm text-amber-950 flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Fresh Local Meat Sourcing
                </h4>
                <p className="text-xs text-amber-900/80">
                  Country chicken, grass-fed mutton, fresh sea prawns, fish fillets, and crab are purchased daily from local fishermen and farmers.
                </p>
              </div>

              <div className="bg-amber-100/70 p-4 rounded-xl border border-amber-300">
                <h4 className="font-serif font-bold text-sm text-amber-950 flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Made Fresh to Order
                </h4>
                <p className="text-xs text-amber-900/80">
                  We never keep pre-packaged old stock. Every batch of non-veg pickle is fried and seasoned fresh against your specific order.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* International Packing Standards */}
      <section className="bg-gradient-to-b from-amber-100/60 to-amber-50 py-16 border-y border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-200 px-3 py-1 rounded-full">
              Global Standards
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-amber-950">
              3-Layer Leak-Proof & Shock-Proof Packaging
            </h2>
            <p className="text-xs sm:text-sm text-amber-900/80">
              Specially engineered packaging to withstand long international flights and courier handling without spill or aroma leakage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-amber-300 shadow-md text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-800 flex items-center justify-center mx-auto font-bold font-serif text-lg">
                1
              </div>
              <h3 className="font-serif font-bold text-base text-amber-950">Primary Vacuum Seal</h3>
              <p className="text-xs text-amber-900/80 leading-relaxed font-sans">
                Food-grade leak-proof heavy duty glass & pet containers vacuum sealed to lock in aroma and prevent oxidation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-amber-300 shadow-md text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto font-bold font-serif text-lg">
                2
              </div>
              <h3 className="font-serif font-bold text-base text-amber-950">Shock-Proof Cushion Wrap</h3>
              <p className="text-xs text-amber-900/80 leading-relaxed font-sans">
                Multi-layer air bubble insulation and shock-absorbent cushioning protecting containers against transit bumps.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-amber-300 shadow-md text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto font-bold font-serif text-lg">
                3
              </div>
              <h3 className="font-serif font-bold text-base text-amber-950">Custom Foreign Labeling</h3>
              <p className="text-xs text-amber-900/80 leading-relaxed font-sans">
                Clear international customs documentation and free export packing included with all overseas express shipments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-5">
        <h2 className="font-serif text-3xl font-extrabold text-amber-950">
          Ready to Experience Authentic Nellore Non-Veg Pickles?
        </h2>
        <p className="text-xs sm:text-sm text-amber-900/80">
          Place your order directly via WhatsApp or browse our full 20-item non-veg pickle catalog!
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link
            href="/menu"
            className="bg-amber-950 hover:bg-amber-900 text-amber-100 font-bold text-sm px-6 py-3 rounded-xl shadow-lg flex items-center gap-2"
          >
            <span>Explore Non-Veg Pickles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
