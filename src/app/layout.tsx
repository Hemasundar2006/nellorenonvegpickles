import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { Footer } from '@/components/Footer';
import { MobileBottomNav } from '@/components/MobileBottomNav';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#78350F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://nellorenonvegpickles.com'),
  title: {
    default: 'Nellore Non Veg Pickles | Authentic Homemade Andhra Non-Veg Pickles by Pari',
    template: '%s | Nellore Non Veg Pickles',
  },
  description:
    'Order authentic homemade Andhra Non-Veg Pickles from Nellore. Chicken, Mutton, Prawn, Fish, Crab, & Gongura specials crafted fresh to order by Pari. 100% natural ingredients, zero preservatives, and international leak-proof delivery worldwide.',
  keywords: [
    'Nellore Non Veg Pickles',
    'Nellore Chicken Pickle',
    'Nellore Mutton Pickle',
    'Nellore Prawn Pickle',
    'Andhra non veg pickles online',
    'homemade chicken pickle Nellore',
    'boneless mutton pickle',
    'gongura chicken pickle',
    'gongura prawn pickle',
    'fish pickle online India',
    'crab pickle Andhra',
    'Pari Nellore pickles',
    'international pickle shipping USA UK',
    'authentic Andhra pickles online',
    'best non veg pickles in Andhra Pradesh',
  ],
  authors: [{ name: 'Pari - Nellore Non Veg Pickles', url: 'https://nellorenonvegpickles.com' }],
  creator: 'Nellore Non Veg Pickles',
  publisher: 'Nellore Non Veg Pickles',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: 'https://nellorenonvegpickles.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://nellorenonvegpickles.com',
    siteName: 'Nellore Non Veg Pickles',
    title: 'Nellore Non Veg Pickles | Authentic Homemade Andhra Non-Veg Pickles by Pari',
    description:
      'Delicious authentic Nellore Non-Veg Pickles (Chicken, Mutton, Prawn, Fish, Crab) made fresh to order. International leak-proof delivery.',
    images: [
      {
        url: '/images/hero_spicy_pickles.png',
        width: 1200,
        height: 630,
        alt: 'Nellore Non Veg Pickles - Authentic Homemade Andhra Pickles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nellore Non Veg Pickles | Authentic Homemade Pickles by Pari',
    description:
      '100% Homemade Andhra Non-Veg Pickles. Chicken, Mutton, Prawns & Gongura specials with worldwide shipping.',
    images: ['/images/hero_spicy_pickles.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Store', 'FoodEstablishment'],
  name: 'Nellore Non Veg Pickles',
  alternateName: 'Nellore Non Veg Pickles (Pari)',
  image: 'https://nellorenonvegpickles.com/images/hero_spicy_pickles.png',
  url: 'https://nellorenonvegpickles.com',
  telephone: ['+919052421707', '+918074966155'],
  priceRange: '₹250 - ₹1920',
  servesCuisine: ['Andhra', 'Telugu', 'Indian Non-Veg Pickles'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '116, GF, RamNagar 3rd Street, Opposite MGB Mall, Ambedkar Nagar',
    addressLocality: 'Nellore',
    addressRegion: 'Andhra Pradesh',
    postalCode: '524003',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 14.4426,
    longitude: 79.9865,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '74',
    bestRating: '5',
    worstRating: '1',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Nellore Non-Veg Pickles Catalog',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Nellore Boneless Chicken Pickle',
          description: 'Tender juicy boneless chicken cubes slow-cooked in cold-pressed oil and roasted Guntur spices.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Nellore Boneless Mutton Pickle',
          description: 'Succulent grass-fed goat meat pieces marinated with aromatic garam masala and garlic.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Nellore Sea Prawns Pickle',
          description: 'Fresh Bay of Bengal sea prawns sauteed to perfection in spicy tangy ginger-garlic gravy.',
        },
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-amber-50/40 text-amber-950 font-sans flex flex-col antialiased selection:bg-amber-800 selection:text-amber-100"
      >
        <CartProvider>
          <Header />
          <main className="flex-grow pb-16 md:pb-0">{children}</main>
          <CartDrawer />
          <CheckoutModal />
          <Footer />
          <MobileBottomNav />
        </CartProvider>
      </body>
    </html>
  );
}
