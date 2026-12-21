import { CONTACT, SERVICE_AREAS, SITE } from '@/lib/constants';

interface ServiceSchemaProps {
  services: {
    name: string;
    description: string;
  }[];
}

export default function ServiceSchema({ services }: ServiceSchemaProps) {
  return (
    <>
      {services.map((service, index) => {
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: service.name,
          name: service.name,
          description: service.description,
          provider: {
            '@type': 'HomeAndConstructionBusiness',
            '@id': `${SITE.url}/#organization`,
            name: SITE.name,
            url: SITE.url,
            telephone: CONTACT.phoneSchema,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Knoxville',
              addressRegion: 'TN',
              addressCountry: 'US',
            },
          },
          areaServed: SERVICE_AREAS.map((area) => ({
            '@type': 'Place',
            name: area,
            containedInPlace: {
              '@type': 'State',
              name: 'Tennessee',
            },
          })),
        };

        return (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        );
      })}
    </>
  );
}
