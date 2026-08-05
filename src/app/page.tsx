'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Phone, Star, ShieldCheck, Flame, ArrowRight, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { TrustBadges } from '@/components/TrustBadges';
import { BrandLogo } from '@/components/BrandLogo';

export default function HomePage() {
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 6);

  const categoriesOverview = [
    {
      title: 'Chicken Pickles',
      desc: 'Nellore Chicken (Bone-in), Tender Boneless, Roasted Keema & Natu Kodi Pickles.',
      image: '/images/hero_spicy_pickles.png',
      href: '/menu?category=Chicken+Pickles',
      count: '6 Varieties',
    },
    {
      title: 'Mutton Pickles',
      desc: 'Grass-Fed Mutton, Juicy Boneless Cuts, Minced Mutton Keema & Gongura Mutton.',
      image: '/images/hero_spicy_pickles.png',
      href: '/menu?category=Mutton+Pickles',
      count: '5 Varieties',
    },
    {
      title: 'Prawn & Seafood Pickles',
      desc: 'Fresh Nellore Sea Prawns, Jumbo Tiger Prawns, River Fish, Boneless Fillets & Crab.',
      image: '/images/hero_spicy_pickles.png',
      href: '/menu?category=Prawn+%26+Seafood+Pickles',
      count: '6 Varieties',
    },
    {
      title: 'Gongura Special Pickles',
      desc: 'Tangy Andhra Gongura leaves blended with Chicken, Mutton, Prawn, Fish & Crab.',
      image: '/images/hero_spicy_pickles.png',
      href: '/menu?category=Gongura+Special+Pickles',
      count: '6 Varieties',
    },
    {
      title: 'Boneless & Keema Specials',
      desc: 'Melt-in-mouth boneless meat cubes and spicy crispy minced keema for hot rice & dosas.',
      image: '/images/hero_spicy_pickles.png',
      href: '/menu?category=Boneless+%26+Keema+Specials',
      count: '5 Varieties',
    },
    {
      title: 'All Non-Veg Pickles',
      desc: 'Explore all 20 authentic homemade Nellore non-veg pickle varieties handcrafted by Pari.',
      image: '/images/hero_spicy_pickles.png',
      href: '/menu',
      count: '20 Varieties',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-100/90 via-amber-50 to-amber-100/50 border-b border-amber-200 pt-8 pb-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge Tag */}
              <div className="inline-flex items-center gap-2 bg-amber-900/90 text-amber-200 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Handcrafted in Nellore • Owner: Pari</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-amber-950 leading-tight tracking-tight">
                Authentic Homemade <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-900 via-amber-900 to-red-800">
                  Nellore Non-Veg Pickles
                </span>
              </h1>

              <p className="text-base sm:text-lg text-amber-900/90 max-w-2xl font-sans leading-relaxed">
                Welcome to <strong>Nellore Non Veg Pickles</strong> — the home of authentic Nellore spicy non-veg pickles. Handcrafted fresh to order using tender country chicken, grass-fed mutton, fresh sea prawns, fish fillets, and succulent crab with <strong>cold-pressed oil and stone-ground spices</strong>. Delivered worldwide with leak-proof packing.
              </p>

              {/* Trust Pill Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl mx-auto lg:mx-0">
                <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-300/80 flex items-center gap-2 text-xs font-bold text-amber-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>100% Fresh Meat</span>
                </div>
                <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-300/80 flex items-center gap-2 text-xs font-bold text-amber-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>Made Fresh on Order</span>
                </div>
                <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-300/80 flex items-center gap-2 text-xs font-bold text-amber-950 col-span-2 sm:col-span-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>Worldwide Shipping</span>
                </div>
              </div>

              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  href="/menu"
                  className="w-full sm:w-auto bg-gradient-to-r from-red-900 to-amber-900 hover:from-red-950 hover:to-amber-950 text-amber-100 font-bold px-8 py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-3 text-base group"
                >
                  <ShoppingBag className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                  <span>Order Non-Veg Pickles</span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                </Link>

                <a
                  href="https://wa.me/919052421707?text=Hi%20Pari,%20I%20want%20to%20order%20Nellore%20Non-Veg%20Pickles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2.5 text-base"
                >
                  <Phone className="w-5 h-5 fill-current" />
                  <span>Order via WhatsApp (9052421707)</span>
                </a>
              </div>

              {/* Google Review Banner */}
              <div className="pt-3 flex items-center justify-center lg:justify-start gap-3">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-amber-950">
                  5.0 Rating based on 74+ Google Reviews
                </span>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative Background Blob */}
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-red-600 rounded-3xl blur-2xl opacity-30 animate-pulse" />
                
                <div className="relative bg-amber-50 p-4 rounded-3xl border-2 border-amber-300 shadow-2xl overflow-hidden">
                  <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden">
                    <Image
                      src="/images/hero_spicy_pickles.png"
                      alt="Spicy Andhra Non Veg Pickles"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* Floating Overlay Badge */}
                    <div className="absolute bottom-4 left-4 right-4 bg-amber-950/90 backdrop-blur-md p-4 rounded-xl border border-amber-600/50 text-amber-100 flex items-center gap-3">
                      <div className="p-2 bg-red-800 rounded-lg text-amber-300">
                        <Flame className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-serif font-bold text-sm text-amber-200">
                          Nellore Non-Veg Specials
                        </p>
                        <p className="text-xs text-amber-300">
                          Chicken, Mutton, Prawn, Fish & Crab Pickles
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Quality Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TrustBadges />
      </section>

      {/* Categories Explorer Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800 bg-amber-200/80 px-3.5 py-1 rounded-full border border-amber-300">
            Handcrafted Meat Selections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950">
            Explore Non-Veg Pickle Categories
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80 font-sans">
            Prepared fresh against order using authentic Nellore family spice recipes and cold-pressed oil.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesOverview.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.href}
              className="group bg-white rounded-2xl border border-amber-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col transform hover:-translate-y-1"
            >
              <div className="relative h-48 w-full overflow-hidden bg-amber-100">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute top-3 right-3 bg-amber-900 text-amber-200 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                  {cat.count}
                </span>
                <h3 className="absolute bottom-3 left-4 right-4 font-serif text-xl font-bold text-white drop-shadow-md">
                  {cat.title}
                </h3>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-amber-950/80 line-clamp-2 leading-relaxed">
                  {cat.desc}
                </p>
                <span className="text-xs font-bold text-red-900 group-hover:text-red-750 flex items-center gap-1">
                  <span>View Varieties</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestselling Non-Veg Pickles Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-amber-200">
          <div>
            <div className="flex items-center gap-2 text-red-900 font-bold text-xs uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 fill-red-800" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="font-serif text-3xl font-extrabold text-amber-950">
              Bestselling Nellore Non-Veg Pickles
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-900 hover:text-red-900 bg-amber-100 hover:bg-amber-200 px-5 py-2.5 rounded-xl border border-amber-300 transition-colors"
          >
            <span>View All 20 Varieties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* International Leak-Proof Packing Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-950 via-red-950 to-amber-900 text-amber-100 rounded-3xl p-8 sm:p-12 border-2 border-amber-600 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="bg-amber-800 text-amber-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Export Grade Standards
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-amber-200 leading-tight">
                3-Layer Leak-Proof Packing for International & Domestic Flights
              </h2>
              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-sans">
                Planning to travel to the USA, UK, Canada, Australia, or Dubai? Or sending homemade love to family across India? We pack all non-veg pickles with <strong>shock-absorbent cushioning and airtight seal wraps</strong> to guarantee zero leakage and no smell in luggage.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Airtight Sealed Glass/Pet Containers</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Luggage & Airport Courier Approved</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Made Fresh on Date of Dispatch</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Custom Spice Level (Mild / Medium / Spicy)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-amber-700 shadow-xl">
                <Image
                  src="/images/pickle_jars_packing.png"
                  alt="International Pickle Packing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <div className="flex items-center justify-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-500" />
            ))}
          </div>
          <h2 className="font-serif text-3xl font-extrabold text-amber-950">
            Loved by Andhra Non-Veg Pickle Lovers Worldwide
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/80">
            Read what real customers say on Google about Pari’s authentic Nellore cooking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md space-y-3">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <p className="text-xs text-amber-950/90 leading-relaxed italic">
              "The boneless chicken pickle and Gongura mutton pickle are out of this world! Reminded me of my grandmother's cooking in Nellore. The oil quality and meat tenderness are top notch."
            </p>
            <div className="pt-2 border-t border-amber-100 flex items-center justify-between">
              <span className="font-bold text-xs text-amber-950">Srinivas Reddy</span>
              <span className="text-[11px] text-amber-700">Verified Customer (Google Review)</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md space-y-3">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <p className="text-xs text-amber-950/90 leading-relaxed italic">
              "Ordered Prawn Pickle and Crab Pickle to New Jersey, USA. Arrived in just 4 days, packed securely with zero leakage. The crunch and spice flavor are simply unbeatable!"
            </p>
            <div className="pt-2 border-t border-amber-100 flex items-center justify-between">
              <span className="font-bold text-xs text-amber-950">Lavanya K.</span>
              <span className="text-[11px] text-amber-700">USA International Order</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md space-y-3">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <p className="text-xs text-amber-950/90 leading-relaxed italic">
              "Pari garu makes the best chicken keema and Natu Kodi pickle in Nellore! Authentic gingelly oil aroma and genuine country taste with no artificial chemicals. Highly recommended!"
            </p>
            <div className="pt-2 border-t border-amber-100 flex items-center justify-between">
              <span className="font-bold text-xs text-amber-950">Venkata Krishna</span>
              <span className="text-[11px] text-amber-700">Hyderabad</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
