import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://fanawix.com'),
  icons: { icon: '/logo-mark.webp' },
  title: 'Fanawix | Independent Software & Digital Product Development',
  description:
    'Fanawix is an independent software and digital product development brand based in Mannheim, Germany.',
  openGraph: {
    title: 'Fanawix | Independent Software & Digital Product Development',
    description:
      'Explore Fanawix products and AI research. Based in Mannheim, Germany.',
    type: 'website',
    url: '/',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
