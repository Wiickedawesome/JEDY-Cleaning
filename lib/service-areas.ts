import { SERVICE_AREAS } from './constants';

export interface ServiceAreaPage {
  slug: string;
  name: string;
  /** True for the primary "Knoxville" entry; other entries are surrounding communities. */
  isPrimary: boolean;
}

export function toAreaSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const AREA_PAGES: readonly ServiceAreaPage[] = SERVICE_AREAS.map((name, index) => ({
  slug: toAreaSlug(name),
  name,
  isPrimary: index === 0,
}));

export function getArea(slug: string): ServiceAreaPage | undefined {
  return AREA_PAGES.find((area) => area.slug === slug);
}
