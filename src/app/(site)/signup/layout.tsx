import { PRIVATE_METADATA } from '@/lib/seo';

export const metadata = { ...PRIVATE_METADATA, title: 'Create an account' };

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
