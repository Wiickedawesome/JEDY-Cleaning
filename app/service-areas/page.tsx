import type { Metadata } from 'next';
import Link from 'next/link';
import BreadcrumbSchema from '../components/BreadcrumbSchema';
import { CONTACT, SERVICE_AREAS, SITE } from '@/lib/constants';
import { AREA_PAGES } from '@/lib/service-areas';
import { pageOpenGraph, pageTwitter } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'House Cleaning Service Areas Across Greater Knoxville, TN',
  description:
    `JEDY Cleaning serves ${SERVICE_AREAS.join(', ')} with weekly, deep, and move-in/out house cleaning. Free quotes — call ${CONTACT.phone}.`,
  alternates: { canonical: `${SITE.url}/service-areas` },
  openGraph: pageOpenGraph({
    title: 'House Cleaning Service Areas Across Greater Knoxville, TN',
    description: `House cleaning across ${SERVICE_AREAS.join(', ')}.`,
    url: `${SITE.url}/service-areas`,
  }),
  twitter: pageTwitter({
    title: 'House Cleaning Service Areas Across Greater Knoxville, TN',
    description: `Professional house cleaning in ${SERVICE_AREAS.join(', ')}.`,
  }),
};

export default function ServiceAreasPage() {
  const breadcrumbs = [
    { name: 'Home', url: `${SITE.url}/` },
    { name: 'Service Areas', url: `${SITE.url}/service-areas/` },
  ];

  return (
    <main className="min-h-screen bg-cream-50">
      <BreadcrumbSchema items={breadcrumbs} />

      <section className="bg-gradient-to-br from-brand-pink-light/20 via-brand-lavender/20 to-cream-100 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            House Cleaning Service Areas
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            JEDY Cleaning serves Greater Knoxville and surrounding communities with weekly,
            deep, and move-in/out house cleaning.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-10 text-center">
            Communities We Serve
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AREA_PAGES.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-lg p-8 text-center transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-2xl font-serif font-bold text-gray-800 group-hover:text-brand-mauve transition-colors">
                  {area.name}
                </h3>
                <p className="text-gray-600 mt-2">House cleaning services in {area.name}, TN</p>
              </Link>
            ))}
          </div>
          <p className="text-gray-600 text-center mt-10 max-w-2xl mx-auto">
            Don&apos;t see your town? Call{' '}
            <a href={CONTACT.phoneHref} className="font-semibold text-brand-mauve hover:text-brand-pink">
              {CONTACT.phone}
            </a>{' '}
            or use our{' '}
            <Link href="/contact" className="font-semibold text-brand-mauve hover:text-brand-pink">
              contact form
            </Link>{' '}
            to ask about your area.
          </p>
        </div>
      </section>
    </main>
  );
}
