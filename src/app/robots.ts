import { MetadataRoute } from 'next';

export const revalidate = 900;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/dashboard/', '/scanner/'],
    },
    sitemap: 'https://handicaplab.dev/sitemap.xml',
  };
}
