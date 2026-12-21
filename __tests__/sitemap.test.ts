import { SITE } from '../lib/constants';
import { AREA_PAGES } from '../lib/service-areas';
import { SERVICES } from '../lib/services';
import robots from '../app/robots';
import sitemap from '../app/sitemap';

describe('sitemap', () => {
  const entries = sitemap();
  const urls = entries.map((entry) => entry.url);

  it('lists every canonical route with a trailing slash', () => {
    expect(urls).toEqual([
      `${SITE.url}/`,
      `${SITE.url}/about/`,
      `${SITE.url}/services/`,
      `${SITE.url}/contact/`,
      `${SITE.url}/privacy/`,
      ...SERVICES.map((service) => `${SITE.url}/services/${service.slug}/`),
      `${SITE.url}/service-areas/`,
      ...AREA_PAGES.map((area) => `${SITE.url}/service-areas/${area.slug}/`),
    ]);
  });

  it('does not emit a build-time lastModified date', () => {
    for (const entry of entries) {
      expect(entry.lastModified).toBeUndefined();
    }
  });
});

describe('robots', () => {
  it('references the sitemap without a host directive', () => {
    const config = robots();

    expect(config.sitemap).toBe(`${SITE.url}/sitemap.xml`);
    expect(Object.keys(config)).not.toContain('host');
  });
});
