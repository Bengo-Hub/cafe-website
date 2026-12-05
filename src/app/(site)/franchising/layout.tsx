import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Franchising',
  description: `Open an Urban Loft cafe in your town. We are looking for partners beyond ${SITE.town}: you bring the site and the capital, we bring the menu, the systems and the training.`,
  path: '/franchising',
});

export default function FranchisingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
