import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Staff, account and sign-in pages. Those pages also carry a noindex robots tag.
        disallow: ['/api/', '/admin/', '/private/', '/dashboard', '/login', '/signup', '/profile', '/auth', '/unauthorized'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
