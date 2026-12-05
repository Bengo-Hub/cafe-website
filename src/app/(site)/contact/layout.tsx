import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact us',
  description: `Call, WhatsApp or message ${SITE.name} in ${SITE.town}, Kenya, for bookings, quotes and anything else. We reply the same day. Directions and opening hours.`,
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
