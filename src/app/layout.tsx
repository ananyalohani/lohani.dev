import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { profile } from '@/data/profile';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lohani.dev'),
  title: { default: 'Ananya Lohani', template: '%s · Ananya Lohani' },
  description: profile.tagline,
  openGraph: {
    title: 'Ananya Lohani',
    description: profile.tagline,
    url: 'https://lohani.dev',
    images: ['/images/ananya-seo.png'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='flex min-h-screen flex-col font-sans leading-relaxed'>
        <Nav />
        <main className='mx-auto w-full max-w-2xl flex-1 px-6'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
