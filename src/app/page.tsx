import { JsonLd } from '@/components/JsonLd';
import { restaurantJsonLd } from '@/lib/seo';
import type { Metadata } from 'next';
import HomePage from './home-page';

// Title, description and share cards come from the root layout; the home page adds its canonical URL.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Page() {
  return (
    <>
      <JsonLd data={restaurantJsonLd()} />
      <HomePage />
    </>
  );
}
