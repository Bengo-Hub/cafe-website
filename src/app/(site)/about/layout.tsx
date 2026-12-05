import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About us',
  description: `Urban Loft opened in ${SITE.town} in 2023 as a cafe where you can eat well, get work done and meet people, all in the same afternoon. Our story and how we work.`,
  path: '/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
