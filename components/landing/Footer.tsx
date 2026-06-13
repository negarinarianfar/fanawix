import { Mail, MapPin } from 'lucide-react';
import Logo from './Logo';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-10">
      <div className="mx-auto grid max-w-7xl gap-8 text-sm text-zinc-500 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs leading-6">
            Negar Arianfar — web design, AI solutions, and machine learning research.
          </p>
        </div>

        <div className="flex flex-wrap gap-6">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-gold">
              {link.label}
            </a>
          ))}
        </div>

        <div className="space-y-2">
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-gold" />
            <a href="mailto:info@fanawix.com" className="transition hover:text-gold">
              info@fanawix.com
            </a>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold" />
            Mannheim, Germany
          </p>
          <p className="pt-2">© 2026 Negar Arianfar · Fanawix</p>
        </div>
      </div>
    </footer>
  );
}
