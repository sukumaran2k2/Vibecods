import type { Metadata } from 'next';
import './globals.css';
import ThemeProvider from './components/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'Vibecods — Independent full-stack web development studio',
    template: '%s · Vibecods',
  },
  description:
    'Vibecods is an independent full-stack web development practice by Sukumaran S., based in Chennai, India. Marketing sites, product UIs, and Next.js web apps for founders, agencies, and product teams. Currently taking new client projects.',
  keywords: [
    'independent web development studio',
    'freelance Next.js developer',
    'React full-stack developer',
    'full-stack developer Chennai',
    'web development India',
    'Next.js agency',
    'TypeScript developer',
    'Sukumaran',
    'Vibecods',
  ],
  authors: [{ name: 'Sukumaran S.' }],
  creator: 'Sukumaran S.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Vibecods',
    title: 'Vibecods — Independent full-stack web development studio',
    description:
      'An independent full-stack practice building considered marketing sites, product UIs, and Next.js web apps. Currently taking new client projects.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vibecods — Independent full-stack studio',
    description:
      'Marketing sites, product UIs, and Next.js web apps, built end-to-end. Based in Chennai, working worldwide. Currently taking new client projects.',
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
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
