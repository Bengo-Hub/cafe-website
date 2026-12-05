import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

// The nested service pages set their own metadata in their layouts, which replaces this.
export const metadata = pageMetadata({
  title: 'What we do',
  description: `Food, a work hub, rooms, events and catering at ${SITE.name} in ${SITE.town}, Kenya. Everything under one roof, from breakfast to a bed for the night.`,
  path: '/services',
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
