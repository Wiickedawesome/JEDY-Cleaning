import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BreadcrumbSchema from '../../components/BreadcrumbSchema';
import FAQSection from '../../components/FAQSection';
import ServiceSchema from '../../components/ServiceSchema';
import { CheckIcon, PhoneIcon } from '../../components/Icons';
import { CONTACT, SITE } from '@/lib/constants';
import { pageOpenGraph, pageTwitter } from '@/lib/seo';
import { AREA_PAGES } from '@/lib/service-areas';
import { SERVICES, getService } from '@/lib/services';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs returned by generateStaticParams exist (required for static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const path = `/services/${service.slug}`;
  const title = `${service.title} in Knoxville, TN`;

  return {
    title,
    description: service.metaDescription,
    alternates: { canonical: `${SITE.url}${path}` },
    openGraph: pageOpenGraph({
      title,
      description: service.metaDescription,
      url: `${SITE.url}${path}`,
    }),
    twitter: pageTwitter({ title, description: service.metaDescription }),
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: `${SITE.url}/` },
    { name: 'Services', url: `${SITE.url}/services/` },
    { name: service.title, url: `${SITE.url}${path}/` },
  ];
  const otherServices = SERVICES.filter((candidate) => candidate.slug !== service.slug);

  return (
    <main className="min-h-screen bg-cream-50">
      <ServiceSchema services={[{ name: service.title, description: service.description }]} />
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
                <Link href="/services" className="hover:text-brand-mauve transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-brand-mauve font-semibold">{service.title}</li>
            </ol>
          </nav>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            {service.title} in Knoxville, TN
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl">
            {service.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href={CONTACT.phoneHref}
              data-track-event="phone_click"
              data-track-label={`service_${service.slug}_phone`}
              data-track-category="contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-pink hover:bg-brand-mauve text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <PhoneIcon size={20} />
              Call {CONTACT.phone}
            </a>
            <Link
              href="/contact"
              data-track-event="quote_click"
              data-track-label={`service_${service.slug}_quote`}
              data-track-category="lead"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-white/80 text-brand-mauve px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border-2 border-brand-lavender"
            >
              Get a Free Quote →
            </Link>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">
              What&apos;s included
            </h2>
            <ul className="space-y-4">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-lg text-gray-700">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-pink-light/40 flex items-center justify-center">
                    <CheckIcon className="text-brand-mauve" size={16} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-brand-lavender shadow-warm p-8">
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-4">
              Areas we serve
            </h2>
            <p className="text-gray-600 mb-4">
              {service.title} is available across Greater Knoxville, including:
            </p>
            <ul className="flex flex-wrap gap-2">
              {AREA_PAGES.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="inline-block bg-cream-50 border border-brand-lavender rounded-full px-4 py-1 text-gray-700 hover:text-brand-mauve hover:border-brand-mauve transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/service-areas"
              className="mt-6 inline-block font-semibold text-brand-mauve hover:text-brand-pink transition-colors"
            >
              View all service areas →
            </Link>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-10 text-center">
            Other cleaning services
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group bg-cream-50 rounded-2xl border border-gray-100 shadow-md hover:shadow-lg p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-2 group-hover:text-brand-mauve transition-colors">
                  {other.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{other.description}</p>
              </Link>
            ))}
          </div>
          <p className="text-center mt-10">
            <Link
              href="/services"
              className="font-semibold text-brand-mauve hover:text-brand-pink transition-colors"
            >
              Compare all cleaning services →
            </Link>
          </p>
        </div>
      </section>

      <FAQSection pagePath={path} />

      {/* CTA */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Ready for a <span className="text-brand-mauve">Spotless Home?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Call {CONTACT.phone} or request a free, no-obligation quote for {service.title.toLowerCase()} in Knoxville, TN.
          </p>
          <Link
            href="/contact"
            data-track-event="quote_click"
            data-track-label={`service_${service.slug}_cta`}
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
