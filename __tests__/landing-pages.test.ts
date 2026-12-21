import { SERVICE_AREAS } from '../lib/constants';
import { AREA_PAGES, toAreaSlug } from '../lib/service-areas';
import { SERVICES } from '../lib/services';

describe('landing page data', () => {
  it('has a unique slug for every service', () => {
    const slugs = SERVICES.map((service) => service.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('gives every service a meta description and at least one feature', () => {
    for (const service of SERVICES) {
      expect(service.metaDescription.length).toBeGreaterThan(0);
      expect(service.features.length).toBeGreaterThan(0);
    }
  });

  it('maps every SERVICE_AREAS entry to a unique slugged page', () => {
    const slugs = AREA_PAGES.map((area) => area.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(AREA_PAGES.map((area) => area.name)).toEqual([...SERVICE_AREAS]);
  });

  it('slugifies area names predictably', () => {
    expect(toAreaSlug('West Knoxville')).toBe('west-knoxville');
    expect(toAreaSlug('Oak Ridge')).toBe('oak-ridge');
  });
});
