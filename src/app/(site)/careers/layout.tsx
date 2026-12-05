import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Careers',
  description: `Jobs at ${SITE.name}: we hire cooks, baristas, waiters, cleaners and supervisors from ${SITE.town} and nearby. Send your details and we call you when a place opens.`,
  path: '/careers',
});

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
