import Logo from './Logo';

const companyLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Lab', href: '#ai-lab' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  { label: 'Web Development', href: '#services' },
  { label: 'Custom Web Solutions', href: '#services' },
  { label: 'Maintenance & Support', href: '#services' },
  { label: 'Automation & AI', href: '#services' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050606] px-5 pb-8 pt-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
        {/* Brand */}
        <div>
          <Logo />

          <p className="mt-6 max-w-sm text-sm leading-7 text-zinc-500">
            Professional websites, custom digital solutions and intelligent
            systems for businesses, professionals and startups.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="https://www.linkedin.com/in/negar-arianfar"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center border border-white/10 text-xs font-bold text-zinc-400 transition hover:border-gold hover:text-gold"
            >
              in
            </a>

            <a
              href="https://github.com/negarinarianfar"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center border border-white/10 text-[10px] font-bold text-zinc-400 transition hover:border-gold hover:text-gold"
            >
              GH
            </a>

            <a
              href="mailto:info@fanawix.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center border border-white/10 text-sm text-zinc-400 transition hover:border-gold hover:text-gold"
            >
              @
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Company
          </h3>

          <div className="mt-5 flex flex-col gap-3">
            {companyLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-500 transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Services
          </h3>

          <div className="mt-5 flex flex-col gap-3">
            {serviceLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-500 transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Contact
          </h3>

          <div className="mt-5 space-y-4 text-sm text-zinc-500">
            <p className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-xs text-gold"
              >
                @
              </span>

              <a
                href="mailto:info@fanawix.com"
                className="transition hover:text-gold"
              >
                info@fanawix.com
              </a>
            </p>

            <p className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-gold"
              >
                ◇
              </span>

              Mannheim, Germany
            </p>

            <p className="leading-6">
              Available for local and remote projects.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Negar Arianfar · Fanawix</p>

        <div className="flex gap-5">
          <a href="/imprint" className="transition hover:text-gold">
            Imprint
          </a>

          <a href="/privacy" className="transition hover:text-gold">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}