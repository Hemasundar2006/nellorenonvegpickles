import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Pari & Our Story | Nellore Non Veg Pickles',
  description:
    'Discover the story of Pari and Nellore Non Veg Pickles. Handcrafting authentic non-vegetarian pickles using traditional wood-pressed oils, freshly ground Andhra spices, and zero preservatives since generations.',
  alternates: {
    canonical: 'https://nellorenonvegpickles.com/about',
  },
  openGraph: {
    title: 'About Us | Nellore Non Veg Pickles (Pari)',
    description:
      'Traditional grandmother-style Nellore homemade non-veg pickles crafted fresh upon every order by Pari in Nellore.',
    url: 'https://nellorenonvegpickles.com/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
