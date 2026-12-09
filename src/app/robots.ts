import type { MetadataRoute } from 'next';
import { siteUrl } from './site-url';

export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.CONTEXT === 'deploy-preview' || process.env.CONTEXT === 'branch-deploy';
  return isPreview
    ? { rules: { userAgent: '*', disallow: '/' } }
    : {
      rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] },
      sitemap: new URL('/sitemap.xml', siteUrl).href,
    };
}
