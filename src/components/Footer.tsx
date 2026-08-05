'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Clock, Mail, Globe, Star, Heart, Send } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-amber-950 via-red-950 to-amber-950 text-amber-100 pt-16 pb-10 border-t-4 border-amber-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <BrandLogo variant="full" />
            <p className="text-xs text-amber-200/80 leading-relaxed font-sans mt-3">
              Traditional authentic homemade Andhra Non-Veg Pickles crafted by Pari in Nellore. Fresh country chicken, tender mutton, sea prawns, fish fillets, and crab with handpicked spice blends and zero preservatives.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300 bg-amber-900/60 p-2.5 rounded-xl border border-amber-700/50 w-fit">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>5.0 ⭐ Rated (74+ Google Reviews)</span>
            </div>
          </div>

          {/* Column 2: Direct Contact & Location */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-300 border-b border-amber-800/80 pb-2">
              Store & WhatsApp Contact
            </h4>
            <ul className="space-y-3 text-xs text-amber-200/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Nellore Non Veg Pickles (Pari)</strong><br />
                  116, GF, RamNagar 3rd Street,<br />
                  Opposite MGB Mall, Ambedkar Nagar,<br />
                  Nellore, Andhra Pradesh 524003
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  <strong>Orders / WhatsApp:</strong>{' '}
                  <a href="https://wa.me/919052421707" className="text-amber-300 hover:underline">
                    9052421707
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>
                  <strong>Alternate Contact:</strong>{' '}
                  <a href="tel:8074966155" className="text-amber-300 hover:underline">
                    8074966155
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>
                  <strong>Business Hours:</strong> Open 24 Hours (7 Days a week)
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-amber-300">
                <Globe className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Google Maps Search: <em>"nellorenonvegpickles"</em></span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-300 border-b border-amber-800/80 pb-2">
              Non-Veg Pickles Catalog
            </h4>
            <ul className="space-y-2 text-xs text-amber-200/90 font-medium">
              <li>
                <Link href="/menu?category=Chicken+Pickles" className="hover:text-amber-400 transition-colors">
                  🍗 Chicken Pickles (Bone-in, Boneless, Keema)
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Mutton+Pickles" className="hover:text-amber-400 transition-colors">
                  🍖 Mutton Pickles (Grass-Fed & Boneless)
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Prawn+%26+Seafood+Pickles" className="hover:text-amber-400 transition-colors">
                  🍤 Prawn & Seafood (Sea Prawns, Fish, Crab)
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Gongura+Special+Pickles" className="hover:text-amber-400 transition-colors">
                  🌿 Gongura Non-Veg Specials (Chicken, Mutton, Prawn)
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Boneless+%26+Keema+Specials" className="hover:text-amber-400 transition-colors">
                  🥩 Boneless & Keema Specials
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-amber-400 transition-colors text-amber-300 font-bold">
                  🌶️ View All 20 Non-Veg Pickle Varieties
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: International Shipping & Wholesale */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-amber-300 border-b border-amber-800/80 pb-2">
              International Delivery
            </h4>
            <p className="text-xs text-amber-200/80 leading-relaxed">
              We ship fresh non-veg pickles to non-resident Indians and food lovers in USA, UK, UAE, Canada, Australia, Singapore, and 40+ countries. Free foreign leak-proof vacuum seal packaging included with all international orders.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/919052421707?text=Hi%20Pari,%20I%20want%20to%20inquire%20about%20international%20non%20veg%20pickle%20shipping"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-colors"
              >
                <Send className="w-4 h-4 fill-current" />
                <span>Inquire Overseas Shipping</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-amber-900/80 flex flex-col md:flex-row items-center justify-between text-xs text-amber-300/70 gap-4">
          <p>© {new Date().getFullYear()} Nellore Non Veg Pickles (Owner: Pari). All rights reserved. Made fresh in Nellore.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
            <span>for Authentic Non-Veg Pickle Lovers Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
