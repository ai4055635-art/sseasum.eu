import { ArrowLeft } from 'lucide-react';

export type LegalDocId = 'impressum' | 'datenschutz' | 'agb';

interface LegalPageProps {
  activeDoc: LegalDocId;
  onNavigate: (href: string) => void;
}

const DOC_TABS: { id: LegalDocId; href: string; label: string }[] = [
  { id: 'impressum', href: '/impressum', label: 'Impressum' },
  { id: 'datenschutz', href: '/datenschutz', label: 'Datenschutz' },
  { id: 'agb', href: '/agb', label: 'AGB' },
];

export function LegalPage({ activeDoc, onNavigate }: LegalPageProps) {
  return (
    <section className="relative border-b border-white/[0.08] py-14 md:py-20">
      <div className="studio-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(124,92,255,0.16),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-1.5 text-sm font-medium text-[#d8d6eb] transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zurück zur Startseite</span>
        </a>

        <div className="mt-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
            StarYak Studios · Rechtliches
          </p>

          <nav
            aria-label="Rechtliche Dokumente wechseln"
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#08080c] p-1"
          >
            {DOC_TABS.map((tab) => (
              <a
                key={tab.id}
                href={tab.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tab.href);
                }}
                aria-current={activeDoc === tab.id ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeDoc === tab.id
                    ? 'bg-[#7c5cff] text-white'
                    : 'text-[#a9a7be] hover:text-white'
                }`}
              >
                {tab.label}
              </a>
            ))}
          </nav>

          <h1 className="mt-5 text-balance text-3xl font-extrabold tracking-tight text-[#f4f3fb] sm:text-5xl">
            {activeDoc === 'impressum' && 'Impressum – Angaben gemäß § 5 DDG'}
            {activeDoc === 'datenschutz' && 'Datenschutzerklärung'}
            {activeDoc === 'agb' && 'Allgemeine Geschäftsbedingungen (AGB)'}
          </h1>
          {activeDoc === 'datenschutz' && (
            <p className="mt-3 text-sm text-[#8b89a3]">Stand: Dezember 2026</p>
          )}
          {activeDoc === 'agb' && (
            <p className="mt-3 text-sm text-[#8b89a3]">Stand: Dezember 2026</p>
          )}
        </div>

        <article className="mt-10 max-w-4xl rounded-2xl border border-white/[0.1] bg-[#101018] p-6 text-sm leading-relaxed text-[#cfcde4] sm:p-8">
          {activeDoc === 'impressum' && (
            <div className="space-y-5">
              <section>
                <h2 className="text-base font-semibold text-white">Anbieter</h2>
                <p className="mt-1.5">
                  StarYak Studios Entwicklungen – Apps, Software &amp; Mehr
                  <br />
                  Projektinhaber: Alessio Leone
                  <br />
                  Watzmannstr. 20
                  <br />
                  90471 Nürnberg
                  <br />
                  Deutschland
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">Kontakt</h2>
                <p className="mt-1.5">
                  E-Mail:{' '}
                  <a
                    href="mailto:support@sseasum.eu"
                    className="text-[#c4b5fd] underline underline-offset-2"
                  >
                    support@sseasum.eu
                  </a>
                  <br />
                  Telefon:{' '}
                  <a
                    href="tel:+4922194899503"
                    className="text-[#c4b5fd] underline underline-offset-2"
                  >
                    0221 94899503
                  </a>
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">Haftung für Inhalte</h2>
                <p className="mt-1.5">
                  Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den
                  allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet,
                  übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach
                  Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                  Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach
                  den allgemeinen Gesetzen bleiben hiervon unberührt.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">Verbraucherstreitbeilegung</h2>
                <p className="mt-1.5">
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">Haftung für Links</h2>
                <p className="mt-1.5">
                  Für die Inhalte externer Links ist ausschließlich der jeweilige Anbieter oder
                  Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen
                  Inhalte erkenbar.
                </p>
              </section>
            </div>
          )}

          {activeDoc === 'datenschutz' && (
            <div className="space-y-6">
              <section>
                <h2 className="text-base font-semibold text-white">1. Verantwortlicher</h2>
                <p className="mt-1.5">
                  Alessio Leone – StarYak Studios Entwicklungen, Watzmannstr. 20, 90471 Nürnberg,
                  E-Mail:{' '}
                  <a
                    href="mailto:support@sseasum.eu"
                    className="text-[#c4b5fd] underline underline-offset-2"
                  >
                    support@sseasum.eu
                  </a>
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">2. Verarbeitete Daten</h2>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-white">Anmeldedaten:</strong> Anzeigename,
                    Benutzername, E-Mail-Adresse (falls angegeben) und Passwort (das Passwort nur
                    als Hash). Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.
                  </li>
                  <li>
                    <strong className="text-white">Chat-Inhalte:</strong> Speicherung zur
                    Übermittlung und für den Chatverlauf. Rechtsgrundlage: Art. 6 Abs. 1 lit. b
                    DSGVO.
                  </li>
                  <li>
                    <strong className="text-white">Support-Kommunikation:</strong> Wenn du uns per
                    E-Mail schreibst, verarbeiten wir deine E-Mail-Adresse, gegebenenfalls deinen
                    Namen, den Inhalt deiner Nachricht und den Bearbeitungsverlauf, um deine Anfrage
                    zu beantworten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO, im Übrigen lit. f
                    DSGVO.
                  </li>
                  <li>
                    <strong className="text-white">Technische Daten / Logfiles:</strong> IP-Adresse,
                    Zeitpunkt und Browsertyp zur sicheren Bereitstellung der App und Website,
                    Löschung nach kurzer Zeit. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  3. Hosting &amp; Auftragsverarbeiter
                </h2>
                <ul className="mt-2 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-white">
                      Vercel Inc. (USA) – Hosting dieser Website:
                    </strong>{' '}
                    Bereitstellung und Auslieferung dieser Website. Dabei wird insbesondere deine
                    IP-Adresse verarbeitet. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.
                    Übermittlung in die USA auf Basis des EU-US Data Privacy Frameworks bzw.
                    EU-Standardvertragsklauseln. Weitere Informationen:{' '}
                    <a
                      href="https://vercel.com/legal/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c4b5fd] underline underline-offset-2"
                    >
                      vercel.com/legal/privacy-policy
                    </a>
                    .
                  </li>
                  <li>
                    <strong className="text-white">
                      Freebuff – Hosting der Web-App (StarYak Chat):
                    </strong>{' '}
                    Bereitstellung und Auslieferung der Web-App über den Hosting-Dienst Freebuff.
                  </li>
                  <li>
                    <strong className="text-white">
                      Cloudflare, Inc. (USA) – DNS und Sicherheit:
                    </strong>{' '}
                    Auflösung unserer Domains (DNS) und Schutz von Website und App vor Angriffen und
                    Missbrauch. Dabei läuft der Datenverkehr technisch über die Server von
                    Cloudflare, wobei insbesondere deine IP-Adresse verarbeitet wird.
                    Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Übermittlung in die USA auf Basis
                    des EU-US Data Privacy Frameworks bzw. EU-Standardvertragsklauseln. Weitere
                    Informationen:{' '}
                    <a
                      href="https://www.cloudflare.com/privacypolicy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c4b5fd] underline underline-offset-2"
                    >
                      cloudflare.com/privacypolicy
                    </a>
                    .
                  </li>
                  <li>
                    <strong className="text-white">
                      Supabase Inc. (USA) – Supabase (Datenbank und Authentifizierung):
                    </strong>{' '}
                    Speicherung von Nutzerkonten, Anmeldedaten und Chat-Inhalten sowie die Anmeldung
                    in der App. Systemnachrichten wie die E-Mail zum Zurücksetzen des Passworts
                    versenden wir über diesen Dienst mit dem Absender no-reply@staryak.chat. Weitere
                    Informationen:{' '}
                    <a
                      href="https://supabase.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c4b5fd] underline underline-offset-2"
                    >
                      supabase.com/privacy
                    </a>
                    .
                  </li>
                  <li>
                    <strong className="text-white">
                      Hostinger International Ltd. (Zypern) – E-Mail-Hosting (Hostinger Mail):
                    </strong>{' '}
                    Unser Postfach support@sseasum.eu wird bei Hostinger Mail betrieben. Wenn du uns
                    schreibst, werden deine Nachricht, deine E-Mail-Adresse und die zugehörigen
                    Metadaten dort verarbeitet und gespeichert. Weitere Informationen:{' '}
                    <a
                      href="https://www.hostinger.com/legal/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c4b5fd] underline underline-offset-2"
                    >
                      hostinger.com/legal/privacy-policy
                    </a>
                    .
                  </li>
                  <li>
                    <strong className="text-white">
                      Median (median.co, vormals GoNative.io; USA) – Erstellung der Android-App
                      (APK):
                    </strong>{' '}
                    Die Android-App von StarYak Chat wird mit dem Dienst Median erstellt. Die App
                    zeigt die Web-App unter staryak.chat in einer nativen App-Hülle an; deine Daten
                    werden dabei wie in dieser Datenschutzerklärung beschrieben über die hier
                    genannten Dienste verarbeitet. Median dient uns als Entwicklungswerkzeug zur
                    Erstellung der App-Datei. Solange keine zusätzlichen Median-Dienste (zum
                    Beispiel Push-Benachrichtigungen oder Analyse-Funktionen) aktiviert sind, werden
                    dabei keine Nutzerdaten an Median übermittelt. Weitere Informationen: median.co.
                    Die Android-App und die Windows-App von StarYak Chat nutzen dieselben Dienste und Daten wie die Web-App (Supabase, Freebuff). Es werden keine zusätzlichen Tracking- oder Analyse-Dienste eingebunden.
                  </li>
                  <li>
                    <strong className="text-white">
                      anny GmbH, Cäcilienstraße 30, 50667 Köln – KI-Telefonassistent anny AI:
                    </strong>{' '}
                    Details siehe Abschnitt 8. Als Unterauftragsverarbeiter setzt anny die Dialogine
                    GmbH (Köln, Deutschland) für den Betrieb der KI-Assistenten-Plattform und die
                    Sprach- und Nachrichtenverarbeitung ein.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">4. Cookies</h2>
                <p className="mt-1.5">
                  Wir verwenden nur technisch notwendige Cookies (Login-Sitzung und
                  Sicherheitsfunktionen). Es gibt keine Werbung, kein Tracking und keine
                  Analyse-Tools.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">5. Speicherdauer</h2>
                <p className="mt-1.5">
                  Konto-Daten werden bis zur Kontolöschung gespeichert. Chat-Nachrichten bleiben bis
                  zur Selbstlöschung erhalten. Logfiles werden nach wenigen Tagen gelöscht.
                  Support-Anfragen (E-Mails) speichern wir so lange, wie es zur
                  Bearbeitung erforderlich ist, und löschen sie danach, soweit keine gesetzlichen
                  Aufbewahrungspflichten entgegenstehen.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">6. Deine Rechte</h2>
                <p className="mt-1.5">
                  Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art.
                  17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und
                  Widerspruch (Art. 21 DSGVO). Außerdem hast du ein Beschwerderecht bei einer
                  Aufsichtsbehörde, zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht
                  (BayLDA), E-Mail:{' '}
                  <a
                    href="mailto:poststelle@lda.bayern.de"
                    className="text-[#c4b5fd] underline underline-offset-2"
                  >
                    poststelle@lda.bayern.de
                  </a>
                  . Anfragen richtest du an{' '}
                  <a
                    href="mailto:support@sseasum.eu"
                    className="text-[#c4b5fd] underline underline-offset-2"
                  >
                    support@sseasum.eu
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">7. Keine Profilerstellung</h2>
                <p className="mt-1.5">
                  Es findet keine automatisierte Entscheidungsfindung und keine Profilerstellung
                  statt.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  8. Einsatz von anny AI (KI-Telefonassistent)
                </h2>
                <p className="mt-1.5">
                  Für unseren 24/7 Kundenservice am Telefon nutzen wir das Produkt anny AI, einen
                  Dienst der anny GmbH, Cäcilienstraße 30, 50667 Köln („anny“). anny AI nimmt
                  Anrufe automatisiert entgegen. Support-Anfragen werden über den KI-Assistenten
                  nicht gestellt oder bearbeitet, sondern ausschließlich per E-Mail. Zu Beginn des
                  Anrufs weist eine Ansage darauf hin, dass du mit einem KI-System sprichst.
                </p>

                <h3 className="mt-4 text-sm font-semibold text-white">
                  Welche Daten werden verarbeitet?
                </h3>
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                  <li>Deine Telefonnummer sowie Datum, Uhrzeit und Dauer des Anrufs</li>
                  <li>
                    Gesprächsinhalte (Sprach- bzw. Textdaten), die du im Austausch mit dem
                    KI-Assistenten äußerst
                  </li>
                  <li>
                    Vom KI-Assistenten erzeugte Transkripte, Gesprächsverläufe und Zusammenfassungen
                  </li>
                  <li>
                    Eine Audioaufnahme des Gesprächs, sofern die Aufzeichnungsfunktion aktiviert ist
                  </li>
                </ul>

                <h3 className="mt-4 text-sm font-semibold text-white">Zweck und Rechtsgrundlage</h3>
                <p className="mt-1.5">
                  Wir verarbeiten die Daten, um Anrufe entgegenzunehmen und unsere Erreichbarkeit
                  rund um die Uhr sicherzustellen. Support-Anfragen bearbeiten wir nicht über den
                  KI-Assistenten, sondern ausschließlich per E-Mail. Rechtsgrundlage ist Art. 6 Abs.
                  1 lit. f DSGVO (berechtigtes Interesse an einer effizienten Kommunikation und
                  Erreichbarkeit).
                </p>
                <p className="mt-2">
                  Wird ein Gespräch aufgezeichnet, wirst du zu Beginn ausdrücklich darauf
                  hingewiesen und um dein Einverständnis gebeten. Rechtsgrundlage der Aufzeichnung
                  ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Du kannst sie jederzeit
                  mit Wirkung für die Zukunft widerrufen, zum Beispiel per E-Mail an{' '}
                  <a
                    href="mailto:support@sseasum.eu"
                    className="text-[#c4b5fd] underline underline-offset-2"
                  >
                    support@sseasum.eu
                  </a>
                  .
                </p>

                <h3 className="mt-4 text-sm font-semibold text-white">Auftragsverarbeitung</h3>
                <p className="mt-1.5">
                  Mit der anny GmbH besteht ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO.
                  Die Verarbeitung erfolgt grundsätzlich innerhalb der Europäischen Union. Erfordern
                  einzelne Funktionen (z. B. bestimmte Voice-Modelle) technisch bedingt eine
                  Verarbeitung außerhalb der EU, erfolgt die Übermittlung auf Grundlage geeigneter
                  Garantien nach Art. 46 DSGVO (z. B. EU-Standardvertragsklauseln und zusätzliche
                  Schutzmaßnahmen).
                </p>
                <p className="mt-2">
                  Einzelne Voice-, Speech-to-Text-, Text-to-Speech- und KI-Modell-Anbieter sind
                  technisch nur mit Hosting in den USA verfügbar. Die Übermittlung erfolgt dann auf
                  Grundlage der EU-Standardvertragsklauseln. Die Liste der Unterauftragsverarbeiter
                  pflegt anny in Anlage 2 des Auftragsverarbeitungsvertrags.
                </p>

                <h3 className="mt-4 text-sm font-semibold text-white">
                  Kein Training von KI-Modellen
                </h3>
                <p className="mt-1.5">
                  Deine Gespräche und Daten werden nicht zum Training, zur Feinabstimmung oder zur
                  sonstigen Verbesserung von KI-Modellen genutzt, die anderen Kunden oder Dritten
                  zugutekämen. Anny stellt das auch gegenüber ihren Unterauftragsverarbeitern
                  vertraglich sicher.
                </p>

                <h3 className="mt-4 text-sm font-semibold text-white">
                  Hinweis zu sensiblen Daten
                </h3>
                <p className="mt-1.5">
                  Bitte nenne am Telefon keine besonders sensiblen Daten (zum Beispiel
                  Gesundheitsdaten), wenn es für dein Anliegen nicht nötig ist. Solltest du es
                  dennoch tun, verarbeiten wir sie nur im Rahmen deines Anliegens und mit erhöhten
                  Schutzmaßnahmen.
                </p>

                <h3 className="mt-4 text-sm font-semibold text-white">Speicherfristen</h3>
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                  <li>
                    <strong className="text-white">Anrufaufzeichnungen (Audio):</strong>{' '}
                    automatische Löschung nach 7 Tagen
                  </li>
                  <li>
                    <strong className="text-white">Transkripte und Gesprächsverläufe:</strong>{' '}
                    Löschung gemäß den vertraglich festgelegten Fristen, spätestens 60 Tage nach
                    Vertragsende, soweit keine gesetzlichen Aufbewahrungspflichten bestehen
                  </li>
                  <li>
                    <strong className="text-white">Sicherungskopien:</strong> Aus technisch
                    bedingten Backups werden die Daten spätestens nach 35 Tagen überschrieben und
                    sind bis dahin für die weitere Verarbeitung gesperrt
                  </li>
                </ul>

                <h3 className="mt-4 text-sm font-semibold text-white">
                  Automatisierte Entscheidungen
                </h3>
                <p className="mt-1.5">
                  Der KI-Assistent trifft keine vollautomatisierten Entscheidungen im Sinne von Art.
                  22 DSGVO, die dir gegenüber rechtliche Wirkung entfalten oder dich in ähnlicher
                  Weise erheblich beeinträchtigen. Du kannst jederzeit Kontakt zu uns aufnehmen, um
                  einen Vorgang zu korrigieren. Deine Rechte und die zuständige Aufsichtsbehörde
                  findest du in Abschnitt 6.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">9. Änderungen</h2>
                <p className="mt-1.5">
                  Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich die App, die
                  Website oder die Rechtslage ändert. Es gilt die jeweils hier veröffentlichte
                  Fassung mit dem oben genannten Stand.
                </p>
              </section>
            </div>
          )}

          {activeDoc === 'agb' && (
            <div className="space-y-5">
              <section>
                <h2 className="text-base font-semibold text-white">§ 1 Geltungsbereich</h2>
                <p className="mt-1.5">
                  Diese AGB gelten für die Nutzung von StarYak Chat unter staryak.chat. Anbieter ist
                  Alessio Leone, StarYak Studios Entwicklungen, Watzmannstr. 20, 90471 Nürnberg.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 2 Leistungsumfang</h2>
                <p className="mt-1.5">
                  StarYak Chat ist eine kostenlose Chat-Web-App, die im Browser genutzt wird. Es
                  besteht kein Anspruch auf bestimmte Funktionen. Die App wird „wie besehen“
                  bereitgestellt. Eine Verfügbarkeit von 100 % wird nicht zugesichert. Der 24/7
                  Kundenservice am Telefon wird von einem KI-Assistenten betreut: Seine Auskünfte
                  können unrichtig oder unvollständig sein und sind keine verbindlichen Zusagen.
                  Optional steht ein Gaming-Modus mit Servern, Kanälen und Sprachräumen zur
                  Verfügung, der jederzeit abgeschaltet werden kann.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 3 Registrierung und Konto</h2>
                <p className="mt-1.5">
                  Für die Nutzung ist ein Konto mit Benutzername und Passwort nötig. Eine
                  E-Mail-Adresse ist nicht erforderlich. Die Angaben müssen zutreffend sein.
                  Zugangsdaten sind geheim zu halten. Jede Person darf nur ein eigenes Konto nutzen.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 4 Pflichten der Nutzer</h2>
                <p className="mt-1.5">
                  Die App darf nicht für rechtswidrige Inhalte oder Handlungen genutzt werden. Dazu
                  zählen insbesondere Beleidigungen, Bedrohungen, Spam und das Verbreiten von
                  Schadsoftware. Angriffe auf die App oder andere Nutzer sind untersagt.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 5 Haftung</h2>
                <p className="mt-1.5">
                  Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von
                  Leben, Körper oder Gesundheit sowie nach dem Produkthaftungsgesetz. Bei leichter
                  Fahrlässigkeit haften wir nur bei Verletzung wesentlicher Vertragspflichten und
                  begrenzt auf den vorhersehbaren, typischen Schaden. Im Übrigen ist die Haftung
                  ausgeschlossen, soweit gesetzlich zulässig.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  § 6 Beendigung und Sperrung
                </h2>
                <p className="mt-1.5">
                  Du kannst dein Konto jederzeit löschen oder per E-Mail die Löschung verlangen. Bei
                  Verstößen gegen diese AGB können wir Konten sperren oder löschen.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 7 Änderungen</h2>
                <p className="mt-1.5">
                  Wir können die App und diese AGB anpassen, wenn dafür ein sachlicher Grund
                  besteht. Wesentliche Änderungen kündigen wir in der App oder per E-Mail an.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 8 Schlussbestimmungen</h2>
                <p className="mt-1.5">
                  Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts. Zwingende
                  Verbraucherschutzvorschriften des Landes, in dem du lebst, bleiben unberührt.
                  Sollte eine Bestimmung unwirksam sein, bleibt die Wirksamkeit der übrigen
                  Bestimmungen unberührt.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">§ 9 Verbraucherstreitbeilegung</h2>
                <p className="mt-1.5">
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </section>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
