import type { MetadataRoute } from 'next';
import { siteUrl } from './site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/privacy-policy', '/terms-of-service'].map((pathname) => ({
    url: new URL(pathname, siteUrl).href,
  }));
}
