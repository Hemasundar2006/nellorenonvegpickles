'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, MessageSquare, CheckCircle2, ShieldCheck, Globe } from 'lucide-react';
import { TrustBadges } from '@/components/TrustBadges';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Pickle Order Inquiry',
    message: '',
  });

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-amber-950 via-red-950 to-amber-900 text-amber-100 py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-600">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="bg-amber-800 text-amber-200 text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
            Open 24 Hours • Nellore, AP
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-200">
            Contact Nellore Non Veg Pickles
          </h1>
          <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Have a question about non-veg pickle customization, bulk orders, or international shipping rates? Reach out to Pari directly on WhatsApp or visit our Nellore store!
          </p>
        </div>
      </section>

      {/* Main Content: Info & Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Business Details Card */}
          <div className="lg:col-span-5 space-y-6 bg-amber-100/80 p-8 rounded-3xl border border-amber-300 shadow-md">
            <h2 className="font-serif text-2xl font-extrabold text-amber-950 border-b border-amber-300 pb-3">
              Store & Factory Address
            </h2>

            <div className="space-y-5 text-sm text-amber-950">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-900 text-amber-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-base text-amber-950">Address</h4>
                  <p className="text-xs text-amber-900/90 leading-relaxed font-sans mt-0.5">
                    <strong>Nellore Non Veg Pickles</strong><br />
                    116, GF, RamNagar 3rd Street,<br />
                    Opposite MGB Mall, Ambedkar Nagar,<br />
                    Nellore, Andhra Pradesh 524003
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-800 text-white flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-base text-amber-950">Phone & WhatsApp Orders</h4>
                  <p className="text-xs text-amber-900/90 font-sans mt-0.5">
                    Primary / WhatsApp: <a href="https://wa.me/919052421707" className="font-bold text-amber-900 hover:underline">+91 9052421707</a><br />
                    Alternate Phone: <a href="tel:8074966155" className="font-bold text-amber-900 hover:underline">+91 8074966155</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-900 text-amber-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-base text-amber-950">Business Hours</h4>
                  <span className="inline-block bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-0.5 rounded border border-emerald-300 mt-1">
                    Open 24 Hours (7 Days a week)
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-900 text-amber-100 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-base text-amber-950">Google Maps Search</h4>
                  <p className="text-xs text-amber-900 font-sans">
                    Search keywords: <em className="font-bold">"nellorenonvegpickles"</em>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="pt-4 border-t border-amber-300">
              <a
                href="https://wa.me/919052421707?text=Hi%20Pari,%20I%20have%20an%20inquiry%20regarding%20pickles"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Chat Instantly on WhatsApp (+91 9052421707)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-amber-200 shadow-md space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-extrabold text-amber-950">
                Send an Order Query or Message
              </h2>
              <p className="text-xs text-amber-800 mt-1">
                Fill out the form below to request a custom bulk quote, international shipping estimate, or spice level modification.
              </p>
            </div>

            {sent ? (
              <div className="bg-emerald-100 border border-emerald-400 text-emerald-900 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h3 className="font-serif font-bold text-lg">Inquiry Received!</h3>
                <p className="text-xs">Pari garu will review your message and reply via WhatsApp or Phone shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-amber-950 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Ramesh Naidu"
                      className="w-full px-3.5 py-2.5 text-sm bg-amber-50/50 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-800 text-amber-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-950 mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="e.g. +91 9052421707"
                      className="w-full px-3.5 py-2.5 text-sm bg-amber-50/50 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-800 text-amber-950"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-amber-950 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="e.g. customer@gmail.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-amber-50/50 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-800 text-amber-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-950 mb-1">Inquiry Type</label>
                    <select
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-amber-50/50 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-800 text-amber-950"
                    >
                      <option value="Pickle Order Inquiry">Pickle Order Inquiry</option>
                      <option value="International Express Shipping Quote">International Express Shipping Quote</option>
                      <option value="Wholesale & Supermarket Supply">Wholesale & Supermarket Supply</option>
                      <option value="Custom Spice Level Order">Custom Spice Level Order</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Message / Items Required *</label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="List the items, weights, and destination country you want to order..."
                    className="w-full px-3.5 py-2.5 text-sm bg-amber-50/50 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-800 text-amber-950"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-950 hover:bg-amber-900 text-amber-100 font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Pari</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="text-center">
          <h3 className="font-serif text-2xl font-extrabold text-amber-950">
            Visit Our Store in Nellore
          </h3>
          <p className="text-xs text-amber-800">
            Opposite MGB Mall, RamNagar 3rd Street, Ambedkar Nagar, Nellore
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border-2 border-amber-300 shadow-xl h-96 w-full">
          <iframe
            title="Nellore Non Veg Pickles Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.090382348574!2d79.975!3d14.445!2m3!1f0!0!f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDI2JzAyLjQiTiA3OcKwNTgnMzAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />
    </div>
  );
}
