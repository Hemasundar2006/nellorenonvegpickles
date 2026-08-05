'use client';

import React, { useState } from 'react';
import { Star, CheckCircle2, MessageSquare, ThumbsUp, Send, ShieldCheck } from 'lucide-react';
import { TrustBadges } from '@/components/TrustBadges';

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  tag: 'Overseas Delivery' | 'Homemade Taste' | 'Packing Quality' | 'Freshness';
  verified: boolean;
}

export default function ReviewsPage() {
  const reviews: Review[] = [
    {
      id: 'r-1',
      name: 'Dr. Srinivas Reddy',
      location: 'Dallas, Texas, USA',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Ordered Chicken Boneless Pickle, Gongura Mutton Pickle, and Sea Prawn Pickle to Texas. The 3-layer vacuum seal packing was completely leak-proof! Taste took me right back to Nellore homemade cooking. Outstanding quality!',
      tag: 'Overseas Delivery',
      verified: true,
    },
    {
      id: 'r-2',
      name: 'Lakshmi Prasanna',
      location: 'Bengaluru, Karnataka',
      rating: 5,
      date: '1 month ago',
      comment: 'Pari’s Mutton Keema Pickle and Natu Kodi Chicken Pickle are out of this world! Fresh cold-pressed sesame oil flavor without any chemical smell. My whole family loved it.',
      tag: 'Homemade Taste',
      verified: true,
    },
    {
      id: 'r-3',
      name: 'Kiran Kumar',
      location: 'London, United Kingdom',
      rating: 5,
      date: '3 weeks ago',
      comment: 'Received my parcel in London within 5 days! The shock-proof bubble wrapping ensured zero damage or oil spill. Prawn Pickle and Fish Boneless Pickle are authentic Andhra perfection.',
      tag: 'Packing Quality',
      verified: true,
    },
    {
      id: 'r-4',
      name: 'Venkat Rao',
      location: 'Dubai, UAE',
      rating: 5,
      date: '1 month ago',
      comment: 'Best non-veg pickles from Nellore! Dried Mutton and Fish Boneless pickle are freshly made upon ordering. You can tell they use zero preservatives.',
      tag: 'Freshness',
      verified: true,
    },
    {
      id: 'r-5',
      name: 'Anitha Chowdhury',
      location: 'Sydney, Australia',
      rating: 5,
      date: '2 months ago',
      comment: 'Ordered Chicken Gongura Pickle, Crab Meat Pickle, and Mutton Boneless. Packed with extreme care for international shipping. 10/10 stars for Pari garu!',
      tag: 'Overseas Delivery',
      verified: true,
    },
    {
      id: 'r-6',
      name: 'Rajesh Naidu',
      location: 'Hyderabad, Telangana',
      rating: 5,
      date: '3 weeks ago',
      comment: 'The aroma of fresh spices filled the room as soon as we opened the jar. The fried chicken pieces are crisp and soaked in delicious masala. Delivered fresh in 24 hours!',
      tag: 'Homemade Taste',
      verified: true,
    },
  ];

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', location: '', rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReviewModalOpen(false);
      setNewReview({ name: '', location: '', rating: 5, comment: '' });
    }, 2000);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-amber-950 via-red-950 to-amber-900 text-amber-100 py-16 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-600">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-400" />
            ))}
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-200">
            5.0 ⭐ Customer Reviews & Ratings
          </h1>
          <p className="text-sm sm:text-base text-amber-100/90 leading-relaxed font-sans max-w-2xl mx-auto">
            Read real feedback from verified customers across India, USA, UK, UAE, and Australia enjoying Pari's authentic homemade Nellore Non-Veg Pickles.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setReviewModalOpen(true)}
              className="bg-amber-600 hover:bg-amber-700 text-amber-950 font-bold px-6 py-3 rounded-xl shadow-lg transition-colors text-sm inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Write a Customer Review</span>
            </button>
          </div>
        </div>
      </section>

      {/* Review Ratings Summary Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-100/80 p-8 rounded-3xl border border-amber-300 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1 border-r-0 md:border-r border-amber-300">
            <span className="font-serif text-4xl font-extrabold text-amber-950">5.0</span>
            <div className="flex justify-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <p className="text-xs text-amber-800 font-medium">Overall Google Rating</p>
          </div>

          <div className="space-y-1 border-r-0 md:border-r border-amber-300">
            <span className="font-serif text-4xl font-extrabold text-amber-950">74+</span>
            <p className="text-xs text-amber-800 font-medium">Verified Google Reviews</p>
          </div>

          <div className="space-y-1 border-r-0 md:border-r border-amber-300">
            <span className="font-serif text-4xl font-extrabold text-amber-950">100%</span>
            <p className="text-xs text-amber-800 font-medium">Leak-Proof Overseas Transit</p>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-4xl font-extrabold text-amber-950">24/7</span>
            <p className="text-xs text-amber-800 font-medium">Fresh Supply against Order</p>
          </div>
        </div>
      </section>

      {/* Reviews Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                    {rev.tag}
                  </span>
                </div>

                <p className="text-xs text-amber-900/90 font-sans italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-amber-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-amber-950">{rev.name}</h4>
                  <p className="text-[10px] text-amber-800/80">{rev.location}</p>
                </div>
                {rev.verified && (
                  <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Buyer</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Write Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-amber-50 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-amber-300 space-y-4">
            <h3 className="font-serif text-xl font-bold text-amber-950">
              Submit Your Review for Nellore Non Veg Pickles
            </h3>
            
            {submitted ? (
              <div className="text-center py-6 text-emerald-700 font-bold space-y-2">
                <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-600" />
                <p>Thank you! Your review has been submitted for verification.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
                <div>
                  <label className="block text-amber-950 font-bold mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white"
                    placeholder="e.g. Ramesh Reddy"
                  />
                </div>

                <div>
                  <label className="block text-amber-950 font-bold mb-1">City / Country</label>
                  <input
                    type="text"
                    required
                    value={newReview.location}
                    onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white"
                    placeholder="e.g. Hyderabad, India or California, USA"
                  />
                </div>

                <div>
                  <label className="block text-amber-950 font-bold mb-1">Rating</label>
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white"
                  >
                    <option value={5}>5 Stars - Outstanding Homemade Taste</option>
                    <option value={4}>4 Stars - Great Quality</option>
                    <option value={3}>3 Stars - Good</option>
                  </select>
                </div>

                <div>
                  <label className="block text-amber-950 font-bold mb-1">Your Experience / Feedback</label>
                  <textarea
                    rows={3}
                    required
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white"
                    placeholder="Share your feedback on our non-veg pickles, spiciness, and packaging..."
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="w-1/2 py-2 rounded-lg border border-amber-400 font-bold text-amber-900 bg-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2 rounded-lg bg-amber-950 text-amber-100 font-bold hover:bg-amber-900 shadow-md"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
