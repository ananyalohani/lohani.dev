import type { Metadata } from 'next';
import Footer from '@/components/Footer';
const TAGLINE =
  'MSc AI student at TU Delft working on machine translation and speech for low-resource languages.';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lohani.dev'),
  title: { default: 'Ananya Lohani', template: '%s · Ananya Lohani' },
  description: TAGLINE,
  openGraph: {
    title: 'Ananya Lohani',
    description: TAGLINE,
    url: 'https://lohani.dev',
    images: ['/images/ananya-seo.png'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='flex min-h-screen flex-col font-sans leading-relaxed'>
        <main className='mx-auto w-full max-w-2xl flex-1 px-6 pt-16 sm:pt-24'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
