export default function LegalLinks() {
  return (
    <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
      <a href="/imprint" lang="de" className="transition hover:text-gold">Impressum</a>
      <a href="/privacy" lang="de" className="transition hover:text-gold">Datenschutzerklärung</a>
    </nav>
  );
}
