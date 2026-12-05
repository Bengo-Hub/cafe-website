import { PRIVATE_METADATA } from '@/lib/seo';

export const metadata = { ...PRIVATE_METADATA, title: 'Your account' };

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
