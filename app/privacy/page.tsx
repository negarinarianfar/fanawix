import type { Metadata } from 'next';
import LegalPage from '@/components/landing/LegalPage';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung | Fanawix',
  description: 'Datenschutzhinweise zur Fanawix-Website. Privacy information for the Fanawix website.',
  alternates: { canonical: '/privacy' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Datenschutzerklärung | Fanawix',
    description: 'Datenschutzhinweise zur Fanawix-Website.',
    url: '/privacy',
    type: 'website',
  },
};

const complaintUrl = 'https://www.baden-wuerttemberg.datenschutz.de/beschwerde/';

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      englishTitle="Privacy notice"
      german={<>
        <h3>Verantwortliche und Geltungsbereich</h3>
        <p>Negar Arianfar, Fanawix, [vollständige Postanschrift ergänzen], Mannheim, Deutschland. Kontakt <a href="mailto:info@fanawix.com">info@fanawix.com</a>. Diese Erklärung gilt für die Fanawix-Website zur Vorstellung von Softwareprodukten. Anwendungen, die gesondert betrieben werden, können vor ihrer öffentlichen Bereitstellung eigene Datenschutzhinweise benötigen.</p>
        <h3>Bereitstellung der Website, Protokolle und Sicherheit</h3>
        <p>Die Website wird über Vercel ausgeliefert. Beim Abruf übermittelt Ihr Browser Verbindungs- und Anfragedaten wie IP-Adresse, angeforderte Ressource und Browserinformationen an die ausliefernde Infrastruktur. Der Hostinganbieter kann für Betrieb und Sicherheit weitere Angaben wie Zeitpunkt, Antwortstatus und Referrer protokollieren. Die Bereitstellung, Fehleranalyse und Abwehr von Missbrauch beruhen auf unserem berechtigten Interesse am sicheren und zuverlässigen Betrieb gemäß Art. 6 Abs. 1 lit. f DSGVO.</p>
        <p>[Vertragspartner und Tarif, Empfänger, tatsächliche Protokolldaten, Zugriff, Speicher- bzw. Löschfristen, Auftragsverarbeitung und relevante Verarbeitungsländer bestätigen und ergänzen.]</p>
        <h3>Kontakt per E-Mail</h3>
        <p>Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre E-Mail-Adresse, den Inhalt der Nachricht und weitere von Ihnen mitgesendete Angaben zur Bearbeitung Ihrer Anfrage. Betrifft die Anfrage einen Vertrag oder vorvertragliche Maßnahmen auf Ihre Anfrage, gilt Art. 6 Abs. 1 lit. b DSGVO. Andernfalls gilt unser berechtigtes Interesse an der Beantwortung von Anfragen nach Art. 6 Abs. 1 lit. f DSGVO. Soweit eine gesetzliche Aufbewahrungspflicht greift, gilt für diese Aufbewahrung Art. 6 Abs. 1 lit. c DSGVO.</p>
        <p>Wir bewahren Nachrichten so lange auf, wie es für die Bearbeitung und gegebenenfalls für gesetzliche Pflichten erforderlich ist. [E-Mail-Anbieter, Empfänger, Speicherorte und konkrete Löschkriterien bestätigen.]</p>
        <p>Die für die Auslieferung erforderlichen Verbindungsdaten fallen beim Aufruf an. Eine E-Mail ist freiwillig. Ohne erreichbare Absenderadresse können wir Ihre Anfrage nicht beantworten. Die Website trifft keine automatisierten Entscheidungen im Sinne von Art. 22 DSGVO.</p>
        <h3>Cookies, Browserspeicher und Analyse</h3>
        <p>Die geprüfte Website-Fassung setzt keine anwendungseigenen Cookies, verwendet keinen LocalStorage oder SessionStorage und enthält keine Besuchsanalyse oder Tracking-Skripte. Schriftdateien und Bilder werden von derselben Website geladen. [Einstellungen und Verhalten der produktiven Hostingumgebung vor Veröffentlichung prüfen.]</p>
        <h3>Externe Links und Drittlandübermittlungen</h3>
        <p>Links zu Negarin Studio, LinkedIn und GitHub führen auf eigenständige Websites. Beim Aufruf gelten deren Datenschutzhinweise. Diese Dienste sind nicht auf Fanawix eingebettet.</p>
        <p>[Für Hosting und E-Mail prüfen, ob Daten außerhalb des EWR verarbeitet werden. Empfänger, Länder, Rechtsgrundlage der Übermittlung und gegebenenfalls Garantien sowie Bezugsmöglichkeiten nach Art. 13 und Art. 44 ff. DSGVO ergänzen.]</p>
        <h3>Ihre Rechte</h3>
        <p>Unter den gesetzlichen Voraussetzungen haben Sie das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15–20 DSGVO). Gegen eine auf Art. 6 Abs. 1 lit. f DSGVO gestützte Verarbeitung können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, Widerspruch einlegen (Art. 21 DSGVO). Wenn eine Verarbeitung auf Einwilligung beruht, können Sie diese mit Wirkung für die Zukunft widerrufen.</p>
        <p>Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, etwa beim <a href={complaintUrl}>LfDI Baden-Württemberg</a> (Art. 77 DSGVO).</p>
      </>}
      english={<>
        <h3>Controller and scope</h3>
        <p>Negar Arianfar, Fanawix, [add full postal address], Mannheim, Germany. Contact <a href="mailto:info@fanawix.com">info@fanawix.com</a>. This notice covers the Fanawix website that introduces its software products. Separately operated applications may need their own notices before public release.</p>
        <h3>Website delivery, logs, and security</h3>
        <p>Vercel serves the website. When you request a page, your browser sends connection and request data such as your IP address, the requested resource, and browser information to the infrastructure serving the site. The host may also log information such as the time, response status, and referrer for operations and security. Website delivery, troubleshooting, and abuse prevention rely on our legitimate interest in running the site securely and reliably under Article 6(1)(f) GDPR.</p>
        <p>[Confirm and add the contracting entity and plan, recipients, actual log data, access, retention or deletion periods, processor terms, and relevant processing countries.]</p>
        <h3>Email inquiries</h3>
        <p>If you email us, we process your email address, message, and any other details you choose to send in order to respond. If your inquiry concerns a contract or precontractual steps you request, Article 6(1)(b) GDPR applies. Otherwise, we rely on our legitimate interest in answering inquiries under Article 6(1)(f). Where a legal retention obligation applies, retention for that purpose relies on Article 6(1)(c).</p>
        <p>We keep correspondence for as long as needed to handle the inquiry and meet any applicable legal obligations. [Confirm the email provider, recipients, processing locations, and specific deletion criteria.]</p>
        <p>Connection data is necessary to deliver the pages you request. Email is voluntary. We need a reachable sender address to reply. The website makes no automated decisions within the meaning of Article 22 GDPR.</p>
        <h3>Cookies, browser storage, and analytics</h3>
        <p>The reviewed version of the website sets no application cookies, uses neither local storage nor session storage, and includes no visitor analytics or tracking scripts. Font files and images load from the site itself. [Verify production hosting settings and behavior before publication.]</p>
        <h3>External links and international transfers</h3>
        <p>Links to Negarin Studio, LinkedIn, and GitHub open separate websites governed by their own privacy notices. Fanawix does not embed those services.</p>
        <p>[Check whether hosting or email involves processing outside the EEA. Add the recipients, countries, legal transfer basis, applicable safeguards, and how to obtain them under Articles 13 and 44 onward GDPR.]</p>
        <h3>Your rights</h3>
        <p>Subject to the applicable conditions, you can request access, rectification, erasure, restriction, and data portability under Articles 15–20 GDPR. You can object to processing based on Article 6(1)(f) for reasons relating to your particular situation under Article 21. Where processing relies on consent, you can withdraw it for the future.</p>
        <p>You can lodge a complaint with a supervisory authority under Article 77 GDPR, such as the <a href={complaintUrl}>Baden-Württemberg data protection authority</a>.</p>
      </>}
    />
  );
}
