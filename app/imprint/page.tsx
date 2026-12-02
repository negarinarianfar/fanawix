import type { Metadata } from 'next';
import LegalPage from '@/components/landing/LegalPage';

export const metadata: Metadata = {
  title: 'Impressum | Fanawix',
  description: 'Anbieterinformationen und Kontakt für Fanawix. Operator and contact details for Fanawix.',
  alternates: { canonical: '/imprint' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Impressum | Fanawix',
    description: 'Anbieterinformationen und Kontakt für Fanawix.',
    url: '/imprint',
    type: 'website',
  },
};

export default function ImprintPage() {
  return (
    <LegalPage
      title="Impressum"
      englishTitle="Legal notice"
      german={<>
        <h3>Angaben gemäß § 5 DDG</h3>
        <address className="not-italic">
          Negar Arianfar · Fanawix<br />
          [Straße, Hausnummer und Postleitzahl ergänzen]<br />
          Mannheim, Deutschland
        </address>
        <h3>Kontakt</h3>
        <p>E-Mail <a href="mailto:info@fanawix.com">info@fanawix.com</a><br />
          Website <a href="https://fanawix.com">fanawix.com</a></p>
        <p>[Geeigneten weiteren Weg für die unmittelbare Kommunikation bestätigen und erforderlichenfalls ergänzen.]</p>
        <h3>Weitere Anbieterangaben</h3>
        <p>[Unternehmensstatus bestätigen. Soweit einschlägig, Rechtsform, Vertretungsberechtigte, Register und Registernummer, Umsatzsteuer-Identifikationsnummer oder Wirtschafts-Identifikationsnummer sowie Angaben zu einer zulassungspflichtigen oder reglementierten Tätigkeit ergänzen.]</p>
      </>}
      english={<>
        <h3>Provider details under Section 5 DDG</h3>
        <address className="not-italic">
          Negar Arianfar · Fanawix<br />
          [Add street, building number, and postal code]<br />
          Mannheim, Germany
        </address>
        <h3>Contact</h3>
        <p>Email <a href="mailto:info@fanawix.com">info@fanawix.com</a><br />
          Website <a href="https://fanawix.com">fanawix.com</a></p>
        <p>[Confirm a suitable additional means of direct communication and add it if required.]</p>
        <h3>Additional provider details</h3>
        <p>[Confirm business status. Where applicable, add the legal form, representative, register and registration number, VAT or business identification number, and details of any licensed or regulated activity.]</p>
      </>}
    />
  );
}
