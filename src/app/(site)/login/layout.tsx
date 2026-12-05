import { PRIVATE_METADATA } from '@/lib/seo';

export const metadata = { ...PRIVATE_METADATA, title: 'Sign in' };

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
