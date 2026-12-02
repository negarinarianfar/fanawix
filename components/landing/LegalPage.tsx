import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import LegalLinks from './LegalLinks';
import Logo from './Logo';

export default function LegalPage({
  title, englishTitle, german, english,
}: {
  title: string;
  englishTitle: string;
  german: ReactNode;
  english: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ink text-zinc-200">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" aria-label="Fanawix home"><Logo /></a>
          <a href="/" className="inline-flex items-center gap-2 text-sm text-gold">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Home
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
        <h1 lang="de" className="break-words font-display text-3xl text-white sm:text-5xl">{title}</h1>
        <p className="mt-2 text-lg text-zinc-300">{englishTitle}</p>
        <aside className="mt-6 space-y-1 border border-gold/40 bg-gold/5 p-4 text-sm leading-6 text-champagne">
          <p lang="de">Lokaler Entwurf. Vor Veröffentlichung müssen die offenen Angaben ergänzt und die Texte geprüft werden.</p>
          <p>Local draft pending owner confirmation and legal review.</p>
        </aside>
        <nav aria-label="Language" className="mt-6 flex gap-5 text-sm text-gold underline underline-offset-4">
          <a href="#de" lang="de">Deutsch</a>
          <a href="#en">English</a>
        </nav>
        <div className="mt-10 space-y-12">
          <section id="de" lang="de" aria-labelledby="de-title" className="space-y-5 leading-7 text-zinc-300 [&_a]:break-words [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white">
            <h2 id="de-title" className="font-display text-2xl text-white">Deutsch</h2>
            {german}
          </section>
          <section id="en" lang="en" aria-labelledby="en-title" className="space-y-5 border-t border-white/10 pt-10 leading-7 text-zinc-300 [&_a]:break-words [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white">
            <h2 id="en-title" className="font-display text-2xl text-white">English</h2>
            {english}
          </section>
        </div>
      </main>
      <footer className="border-t border-white/10 px-5 py-6 text-sm text-zinc-400 sm:px-8">
        <div className="mx-auto max-w-4xl"><LegalLinks /></div>
      </footer>
    </div>
  );
}
