import Link from 'next/link';
import { BUSINESS_HOURS, CONTACT, SERVICE_AREAS, SITE } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brown-800 text-cream-50 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-brand-pink-light">{SITE.nameFull}</h3>
            <p className="text-cream-100">
              Professional cleaning services for the Greater Knoxville area. 
              Making your space sparkle with care and attention.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-brand-pink-light">Services</h4>
            <ul className="space-y-2 text-cream-100">
              <li>
                <Link href="/services/weekly-cleaning" className="hover:text-brand-pink-light transition-colors">
                  Weekly Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/deep-cleaning" className="hover:text-brand-pink-light transition-colors">
                  Deep Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/moving-services" className="hover:text-brand-pink-light transition-colors">
                  Move In/Out
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-brand-pink-light">Company</h4>
            <ul className="space-y-2 text-cream-100">
              <li>
                <Link href="/about" className="hover:text-brand-pink-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-brand-pink-light transition-colors">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-pink-light transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-pink-light transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-brand-pink-light">Contact</h4>
            <p className="text-cream-100 mb-2">
              <a href={`mailto:${CONTACT.email}`} data-track-event="email_click" data-track-label="footer_email" data-track-category="contact" className="hover:text-brand-pink-light transition-colors">
                {CONTACT.email}
              </a>
            </p>
            <p className="text-cream-100 mb-2">
              <a href={CONTACT.phoneHref} data-track-event="phone_click" data-track-label="footer_phone" data-track-category="contact" className="hover:text-brand-pink-light transition-colors">
                {CONTACT.phone}
              </a>
            </p>
            <p className="text-cream-100 text-sm mb-2">
              Hours: {BUSINESS_HOURS.shortDays}, {BUSINESS_HOURS.display}
            </p>
            <p className="text-cream-100 text-sm">
              Serving {SERVICE_AREAS.slice(0, 4).join(', ')} and the Greater Knoxville area.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-cream-100">
          <p>&copy; {currentYear} {SITE.nameFull}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
