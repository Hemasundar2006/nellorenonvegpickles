import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Photo Gallery & International Packaging | Nellore Non Veg Pickles',
  description:
    'View kitchen preparation photos, authentic ingredients, and certified 100% leak-proof international shipping packaging for Nellore Non Veg Pickles delivered worldwide to USA, UK, UAE, Canada, and Australia.',
  alternates: {
    canonical: 'https://nellorenonvegpickles.com/gallery',
  },
  openGraph: {
    title: 'Photo Gallery | Nellore Non Veg Pickles',
    description:
      'Kitchen preparation and international leak-proof courier packaging photos for Nellore Non Veg Pickles.',
    url: 'https://nellorenonvegpickles.com/gallery',
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
