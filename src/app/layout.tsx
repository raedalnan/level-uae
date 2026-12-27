import Footer from '@/components/site/footer';
import Header from '@/components/site/header';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Poppins, Volkhov } from 'next/font/google';
import './globals.css';

const volkhov = Volkhov({
  variable: '--font-volkhov',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const poppins = Poppins({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Level UAE | Portfolio Demo',
  description: 'A frontend portfolio prototype for an engineering consultancy. Not the official Level UAE website.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Level UAE | Portfolio Demo',
    description: 'An unofficial frontend prototype displayed as portfolio work.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Level UAE | Portfolio Demo',
    description: 'An unofficial frontend prototype displayed as portfolio work.',
  },
  icons: { icon: { url: '/logo.svg', type: 'image/svg+xml' } },
  manifest: '/site.webmanifest',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body
        className={`${volkhov.variable} ${poppins.variable} font-poppins bg-light-white antialiased`}
      >
        <aside aria-label="Portfolio demo" className="bg-navy px-4 py-3 text-center text-sm leading-relaxed text-white">
          <strong>Portfolio demo.</strong> This prototype is not the consultancy’s official website.
        </aside>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
