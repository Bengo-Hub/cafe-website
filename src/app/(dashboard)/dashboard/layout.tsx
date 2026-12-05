import { PRIVATE_METADATA } from '@/lib/seo';

// The (dashboard) group layout is a client component, so the noindex metadata sits here.
export const metadata = { ...PRIVATE_METADATA, title: 'Dashboard' };

export default function DashboardMetadataLayout({ children }: { children: React.ReactNode }) {
  return children;
}
