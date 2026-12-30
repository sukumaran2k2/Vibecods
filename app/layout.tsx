import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import ThemeProvider from './components/ThemeProvider';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vibecods.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Web Development & Digital Marketing Chennai | Vibecods',
    template: '%s | Vibecods',
  },
  description:
    'Vibecods is a full-stack web development and digital marketing studio in Chennai. We build websites, web apps, e-commerce stores, and run SEO & digital marketing campaigns. Get a free consultation.',
  keywords: [
    'web development Chennai',
    'digital marketing Chennai',
    'SEO services Chennai',
    'web development company Chennai',
    'e-commerce development Chennai',
    'UI UX design Chennai',
    'Next.js development India',
    'website maintenance Chennai',
    'Vibecods',
  ],
  authors: [{ name: 'Sukumaran S.' }],
  creator: 'Sukumaran S.',
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Vibecods',
    title: 'Web Development & Digital Marketing Chennai | Vibecods',
    description:
      'Vibecods is a full-stack web development and digital marketing studio in Chennai. Websites, web apps, SEO, and growth campaigns — built end-to-end. Get a free consultation.',
    url: BASE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development & Digital Marketing Chennai | Vibecods',
    description:
      'Websites, web apps, SEO, and digital marketing — built end-to-end by Vibecods, a full-stack studio in Chennai. Currently taking new client projects.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('vibecods-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',t||(d?'dark':'light'))}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Vibecods",
              description: "Full-stack web development and digital marketing studio in Chennai offering website development, SEO, e-commerce, UI/UX design, API development, and maintenance services.",
              url: BASE_URL,
              logo: `${BASE_URL}/vibecods-logo.png`,
              image: `${BASE_URL}/vibecods-logo.png`,
              telephone: "",
              email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@vibecods.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Chennai",
                addressRegion: "Tamil Nadu",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 13.0827,
                longitude: 80.2707,
              },
              areaServed: [
                { "@type": "City", name: "Chennai" },
                { "@type": "Country", name: "India" },
              ],
              founder: {
                "@type": "Person",
                name: "Sukumaran S.",
              },
              sameAs: [
                "https://github.com/sukumaran2k2",
              ],
              serviceType: [
                "Web Development",
                "Digital Marketing",
                "SEO Optimization",
                "UI/UX Design",
                "E-Commerce Development",
                "API Development",
                "Website Maintenance",
              ],
              priceRange: "₹15,000 – ₹70,000+",
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
