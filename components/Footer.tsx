import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { contact } from '../lib/contact-details';
import { services } from '../lib/content';
import { brand, footerNav } from '../lib/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label={`${brand.name} home`}>
            <Logo inverse />
          </Link>
          <p>{brand.promise}</p>
          <span className="division">A Nestkey division.</span>
        </div>

        <nav aria-label="Footer navigation">
          <span className="footer-label">Explore</span>
          {footerNav.map(({ label, href }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Services">
          <span className="footer-label">Services</span>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.shortName}
            </Link>
          ))}
        </nav>

        <div className="footer-contact">
          <span className="footer-label">Let’s talk</span>
          <a href={`mailto:${contact.email}`}>
            <Icon name="mail" /> {contact.email}
          </a>
          <a href={`tel:${contact.international}`}>
            <Icon name="phone" /> {contact.phone}
          </a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            <Icon name="message" /> WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {brand.name}.
        </span>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
