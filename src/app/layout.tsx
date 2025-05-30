import Footer from '@/components/footer';
import Header from '@/components/header';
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
  title: 'Level UAE - BIM & Architecture Solutions',
  description:
    'Leading provider of BIM services, architectural design, and construction solutions in the UAE. Expert in sustainable building design and project management.',
  keywords:
    'BIM services, architecture UAE, construction management, sustainable design, building information modeling, architectural design, UAE construction',
  authors: [{ name: 'Level UAE' }],
  creator: 'Level UAE',
  publisher: 'Level UAE',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://leveluae.com',
    title: 'Level UAE - BIM & Architecture Solutions',
    description:
      'Leading provider of BIM services, architectural design, and construction solutions in the UAE.',
    siteName: 'Level UAE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Level UAE - BIM & Architecture Solutions',
    description:
      'Leading provider of BIM services, architectural design, and construction solutions in the UAE.',
    creator: '@leveluae',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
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
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
