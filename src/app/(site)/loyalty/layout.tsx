import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Loyalty rewards',
  description: `Give your phone number when you pay at ${SITE.name} and collect points on food, drinks and work hub passes. Check your points and spend them on your next visit.`,
  path: '/loyalty',
});

export default function LoyaltyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
