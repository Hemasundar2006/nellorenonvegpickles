import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Reviews & Ratings (5.0★) | Nellore Non Veg Pickles',
  description:
    'Read real verified reviews from 74+ delighted customers across India and overseas loving our Nellore chicken, mutton, and prawn pickles handcrafted by Pari. Rated 5.0 out of 5 stars on Google.',
  alternates: {
    canonical: 'https://nellorenonvegpickles.com/reviews',
  },
  openGraph: {
    title: 'Customer Reviews (5.0★) | Nellore Non Veg Pickles',
    description:
      'Discover why food lovers worldwide rate Nellore Non Veg Pickles 5.0 stars for unmatched taste, fresh meat quality, and leak-proof packaging.',
    url: 'https://nellorenonvegpickles.com/reviews',
  },
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
