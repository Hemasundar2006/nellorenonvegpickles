import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us & Store Location (Opp MGB Mall) | Nellore Non Veg Pickles',
  description:
    'Contact Pari at Nellore Non Veg Pickles: 116, GF, RamNagar 3rd Street, Opposite MGB Mall, Ambedkar Nagar, Nellore, Andhra Pradesh 524003. WhatsApp: +91 9052421707. Open 24 Hours for domestic & international pickle orders.',
  alternates: {
    canonical: 'https://nellorenonvegpickles.com/contact',
  },
  openGraph: {
    title: 'Contact Us | Nellore Non Veg Pickles',
    description:
      'Store location opposite MGB Mall Nellore & direct WhatsApp contact (+91 9052421707) for Nellore Non Veg Pickles.',
    url: 'https://nellorenonvegpickles.com/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
