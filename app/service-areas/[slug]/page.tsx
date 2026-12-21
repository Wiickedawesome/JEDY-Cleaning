import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BreadcrumbSchema from '../../components/BreadcrumbSchema';
import FAQSection from '../../components/FAQSection';
import ServiceSchema from '../../components/ServiceSchema';
import { PhoneIcon } from '../../components/Icons';
import { CONTACT, SITE } from '@/lib/constants';
import { pageOpenGraph, pageTwitter } from '@/lib/seo';
import { AREA_PAGES, getArea } from '@/lib/service-areas';
import { SERVICES } from '@/lib/services';

interface AreaPageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs returned by generateStaticParams exist (required for static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return AREA_PAGES.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};

  const path = `/service-areas/${area.slug}`;
  const title = `House Cleaning in ${area.name}, TN`;
  const description = `Professional house cleaning in ${area.name}, TN — weekly, deep, and move-in/out cleaning. Free quotes. Call ${CONTACT.phone}.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE.url}${path}` },
    openGraph: pageOpenGraph({ title, description, url: `${SITE.url}${path}` }),
    twitter: pageTwitter({ title, description }),
  };
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const path = `/service-areas/${area.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: `${SITE.url}/` },
    { name: 'Service Areas', url: `${SITE.url}/service-areas/` },
    { name: area.name, url: `${SITE.url}${path}/` },
  ];
  const otherAreas = AREA_PAGES.filter((candidate) => candidate.slug !== area.slug);

  const intro = area.isPrimary
    ? 'JEDY Cleaning is a locally owned house cleaning service in Knoxville, TN offering weekly, deep, and move-in/out cleaning for homes and small businesses.'
    : `JEDY Cleaning provides professional house cleaning services in ${area.name}, TN and across the Greater Knoxville area.`;

  return (
    <main className="min-h-screen bg-cream-50">
      <ServiceSchema
        services={[
          {
            name: `House cleaning in ${area.name}, TN`,
            description: intro,
          },
        ]}
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-pink-light/20 via-brand-lavender/20 to-cream-100 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-600 mb-6">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-brand-mauve transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/service-areas" className="hover:text-brand-mauve transition-colors">
                  Service Areas
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-brand-mauve font-semibold">{area.name}</li>
            </ol>
          </nav>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            House Cleaning in {area.name}, TN
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl">{intro}</p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href={CONTACT.phoneHref}
              data-track-event="phone_click"
              data-track-label={`area_${area.slug}_phone`}
              data-track-category="contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-pink hover:bg-brand-mauve text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <PhoneIcon size={20} />
              Call {CONTACT.phone}
            </a>
            <Link
              href="/contact"
              data-track-event="quote_click"
              data-track-label={`area_${area.slug}_quote`}
              data-track-category="lead"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-white/80 text-brand-mauve px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border-2 border-brand-lavender"
            >
              Get a Free Quote →
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-10 text-center">
            Cleaning services in {area.name}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-lg p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-2 group-hover:text-brand-mauve transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other areas */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-10 text-center">
            We also serve
          </h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {otherAreas.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/service-areas/${other.slug}`}
                  className="inline-block bg-cream-50 border border-brand-lavender rounded-full px-5 py-2 text-gray-700 hover:text-brand-mauve hover:border-brand-mauve transition-colors"
                >
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8">
            <Link
              href="/service-areas"
              className="font-semibold text-brand-mauve hover:text-brand-pink transition-colors"
            >
              View all service areas →
            </Link>
          </p>
        </div>
      </section>

      <FAQSection pagePath={path} />

      {/* CTA */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Ready for a <span className="text-brand-mauve">Cleaner Home?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Call {CONTACT.phone} for a free, no-obligation quote on house cleaning in {area.name}, TN.
          </p>
          <Link
            href="/contact"
            data-track-event="quote_click"
            data-track-label={`area_${area.slug}_cta`}
            data-track-category="lead"
            className="inline-flex items-center justify-center gap-2 bg-brand-pink hover:bg-brand-mauve text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Get a Free Quote →
          </Link>
        </div>
      </section>
    </main>
  );
}
