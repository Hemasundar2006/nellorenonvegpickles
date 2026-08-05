'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Phone, Menu as MenuIcon, X, Globe, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useCart } from '@/context/CartContext';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { totalItemCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu & Order', href: '/menu' },
    { name: 'About Us', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-amber-50/95 backdrop-blur-md border-b border-amber-200/80 shadow-sm">
      {/* Announcement Bar with Infinite Looping Animation */}
      <div className="bg-gradient-to-r from-red-900 via-amber-900 to-red-950 text-amber-100 text-xs py-2 px-4 shadow-inner overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Looping Marquee Ticker */}
          <div className="relative overflow-hidden flex-1 min-w-0 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="animate-marquee flex items-center gap-6 text-amber-200/90 py-0.5">
              {[1, 2, 3, 4].map((setIndex) => (
                <div key={setIndex} className="flex items-center gap-6 shrink-0">
                  <span className="flex items-center gap-1.5 font-medium whitespace-nowrap">
                    <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>International Shipping Worldwide</span>
                  </span>
                  <span className="text-amber-400/50">•</span>
                  <span className="flex items-center gap-1.5 font-medium whitespace-nowrap">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>100% Homemade (No Chemicals)</span>
                  </span>
                  <span className="text-amber-400/50">•</span>
                  <span className="flex items-center gap-1.5 font-medium whitespace-nowrap text-amber-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>Freshly Made to Order by Pari</span>
                  </span>
                  <span className="text-amber-400/50">•</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fixed WhatsApp CTA */}
          <div className="flex items-center shrink-0 text-xs font-semibold z-10 pl-2">
            <a
              href="https://wa.me/919052421707"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-amber-200 hover:text-white hover:bg-amber-700/80 transition-all bg-amber-800/80 px-2.5 py-1 rounded-full border border-amber-600/50 shadow-sm"
            >
              <Phone className="w-3 h-3 text-emerald-400 fill-emerald-400 shrink-0" />
              <span className="hidden sm:inline">WhatsApp: +91 9052421707</span>
              <span className="sm:hidden">Order</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center min-w-0">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg font-serif text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-amber-900 text-amber-100 shadow-sm'
                      : 'text-amber-950 hover:bg-amber-100/80 hover:text-amber-900'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Cart Icon & WhatsApp Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Order CTA */}
            <a
              href="https://wa.me/919052421707?text=Hi%20Pari,%20I%20want%20to%20order%20Nellore%20Non%20Veg%20Pickles"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-full font-sans text-xs font-bold shadow-md transition-all transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Direct WhatsApp</span>
            </a>

            {/* Persistent Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-full bg-red-900 text-amber-100 hover:bg-red-800 transition-colors shadow-md flex items-center justify-center focus:outline-none"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-amber-400 text-red-950 text-[10px] sm:text-xs font-extrabold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 border-amber-50 shadow-sm animate-pulse">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 sm:p-2 rounded-lg text-amber-950 hover:bg-amber-200/60 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-amber-100/95 border-b border-amber-300 px-4 pt-3 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg font-serif text-base font-medium ${
                  isActive
                    ? 'bg-amber-900 text-amber-100 font-bold'
                    : 'text-amber-950 hover:bg-amber-200/80'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2">
            <a
              href="https://wa.me/919052421707"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-700 text-white w-full py-3 rounded-lg font-bold text-sm"
            >
              <Phone className="w-4 h-4 fill-current" />
              Order on WhatsApp (9052421707)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
