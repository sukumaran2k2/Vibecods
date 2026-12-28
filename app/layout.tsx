import type { Metadata } from 'next';
import './globals.css';
import ThemeProvider from './components/ThemeProvider';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vibecods.com'),
  title: {
    default: 'Web Development Studio in Chennai | Vibecods',
    template: '%s | Vibecods',
  },
  description:
    'Vibecods is a full-stack web studio based in Chennai. We build fast marketing websites, product interfaces and Next.js web apps. Currently taking new client projects.',
  keywords: [
    'web development studio Chennai',
    'Next.js development company',
    'React full-stack studio',
    'web development company Chennai',
    'web development India',
    'Next.js agency Chennai',
    'TypeScript developer',
    'Vibecods',
  ],
  authors: [{ name: 'Sukumaran S.' }],
  creator: 'Sukumaran S.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Vibecods',
    title: 'Vibecods — Full-stack Web Development Studio in Chennai',
    description:
      'Vibecods is a full-stack web studio in Chennai building considered marketing sites, product UIs, and Next.js web apps. Currently taking new client projects.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vibecods — Full-stack Web Studio, Chennai',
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
