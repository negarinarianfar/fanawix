import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Fanawix | Negar Arianfar — Web Design & AI',
  description:
    'Negar Arianfar — web design, AI solutions, machine learning research, and reinforcement learning. Based in Mannheim, Germany.',
  openGraph: {
    title: 'Fanawix | Negar Arianfar — Web Design & AI',
    description:
      'Web design, AI solutions, machine learning research, and reinforcement learning by Negar Arianfar in Mannheim, Germany.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
