'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { negarinStudioServicesUrl } from '@/lib/links';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Products', href: '#products' },
  { label: 'AI Lab', href: '#ai-lab' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Freelance Web Development', href: negarinStudioServicesUrl },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/10 bg-black/80 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a
            href="#home"
            aria-label="Fanawix home"
            className="relative z-50"
          >
            <Logo />
          </a>

          <nav className="hidden items-center gap-7 text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-300 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 transition-colors duration-300 hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden border border-gold/60 bg-gold/10 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold transition duration-300 hover:bg-gold hover:text-black lg:inline-flex"
          >
            Get in Touch
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="relative z-50 rounded-md border border-white/10 p-2 text-zinc-200 transition hover:border-gold/40 hover:text-gold lg:hidden"
            onClick={() => setOpen((previous) => !previous)}
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/85 backdrop-blur-md lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                type: 'spring',
                damping: 28,
                stiffness: 320,
              }}
              className="absolute right-0 top-0 flex h-full w-[min(100%,340px)] flex-col border-l border-white/10 bg-ink px-7 pb-8 pt-24"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-5 text-[10px] uppercase tracking-[0.35em] text-gold">
                Navigation
              </div>

              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/5 py-4 text-sm font-medium uppercase tracking-[0.12em] text-zinc-200 transition hover:text-gold"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}

              <a
                href="#contact"
                className="mt-8 bg-gold px-5 py-3 text-center text-sm font-bold text-black transition hover:bg-champagne"
                onClick={() => setOpen(false)}
              >
                Get in Touch
              </a>

              <p className="mt-auto pt-10 text-xs leading-6 text-zinc-500">
                Independent software and digital product development in Mannheim, Germany.
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
