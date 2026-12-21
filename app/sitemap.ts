import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';
import { AREA_PAGES } from '@/lib/service-areas';
import { SERVICES } from '@/lib/services';

export const dynamic = 'force-static';

type SitemapEntry = {
  path: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: number;
};

// Paths include the trailing slash that `trailingSlash: true` serves, so the
// sitemap points at canonical URLs instead of redirects. `lastModified` is
// intentionally omitted: a build-time timestamp is not a real content date.
const ROUTES: readonly SitemapEntry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/about/', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services/', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact/', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/privacy/', changeFrequency: 'monthly', priority: 0.8 },
  ...SERVICES.map(
    (service): SitemapEntry => ({
      path: `/services/${service.slug}/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  ),
  { path: '/service-areas/', changeFrequency: 'monthly', priority: 0.7 },
  ...AREA_PAGES.map(
    (area): SitemapEntry => ({
      path: `/service-areas/${area.slug}/`,
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  ),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE.url}${path}`,
    changeFrequency,
    priority,
  }));
}
