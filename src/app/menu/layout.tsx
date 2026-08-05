import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Menu & Order Online | Nellore Non Veg Pickles | 20+ Homemade Varieties',
  description:
    'Explore 20+ authentic homemade Nellore non-veg pickles: Boneless Chicken, Country Chicken (Natu Kodi), Mutton Boneless, Sea Prawns, Fish Fillets, Crab, and Gongura non-veg pickles. Handcrafted fresh on order by Pari.',
  alternates: {
    canonical: 'https://nellorenonvegpickles.com/menu',
  },
  openGraph: {
    title: 'Menu Catalog | Nellore Non Veg Pickles',
    description:
      'Buy Andhra Chicken, Mutton, Prawn, Fish, Crab, & Gongura Non-Veg Pickles online. Freshly prepared in Nellore with global shipping.',
    url: 'https://nellorenonvegpickles.com/menu',
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
