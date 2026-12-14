import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { JsonLd, organisationSchema, websiteSchema } from '../lib/seo';
import { brand, noIndex, siteUrl } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: brand.seoTitle,
    template: `%s | ${brand.name}`,
  },
  description: brand.seoDescription,
  applicationName: brand.name,
  robots: noIndex
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: {
    type: 'website',
    siteName: brand.name,
    images: [
      {
        url: '/brand/social-card.png',
        width: 1200,
        height: 630,
        alt: `${brand.name} — Technology that moves businesses forward`,
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#122538',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={[organisationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
