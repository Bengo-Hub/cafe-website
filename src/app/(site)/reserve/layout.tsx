import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Book a table',
  description: `Book a table at ${SITE.name} in ${SITE.town} online. Pick a time and how many of you are coming, and we confirm every booking by phone or text.`,
  path: '/reserve',
});

export default function ReserveLayout({ children }: { children: React.ReactNode }) {
  return children;
}
