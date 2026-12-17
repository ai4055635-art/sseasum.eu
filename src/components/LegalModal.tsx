import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export type LegalDocId = 'impressum' | 'datenschutz' | 'agb';

interface LegalModalProps {
  activeDoc: LegalDocId | null;
  onSelectDoc: (doc: LegalDocId) => void;
  onClose: () => void;
}

const DOC_TABS: { id: LegalDocId; label: string }[] = [
  { id: 'impressum', label: 'Impressum' },
  { id: 'datenschutz', label: 'Datenschutz' },
  { id: 'agb', label: 'AGB' },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function LegalModal({ activeDoc, onSelectDoc, onClose }: LegalModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const isOpen = activeDoc !== null;

    if (isOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      closeButtonRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      const triggerEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (triggerEl && triggerEl.isConnected) {
        triggerEl.focus();
      }
    }
  }, [activeDoc]);

  useEffect(() => {
    if (!activeDoc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.getClientRects().length > 0);

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !dialogRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="flex max-h-[88vh] w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0d0d17] text-[#f4f3fb] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
          <div>
            <div
              role="tablist"
              aria-label="Rechtliche Dokumente wechseln"
              className="mb-3 inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#08080c] p-1"
            >
              {DOC_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDoc === tab.id}
                  onClick={() => onSelectDoc(tab.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    activeDoc === tab.id
                      ? 'bg-[#7c5cff] text-white'
                      : 'text-[#a9a7be] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <h2 id="legal-modal-title" className="text-xl font-bold tracking-tight text-white">
              {activeDoc === 'impressum' && 'Impressum – Angaben gemäß § 5 DDG'}
              {activeDoc === 'datenschutz' && 'Datenschutzerklärung'}
              {activeDoc === 'agb' && 'Allgemeine Geschäftsbedingungen (AGB)'}
            </h2>
            {activeDoc === 'datenschutz' && (
              <p className="mt-1 text-xs text-[#8b89a3]">Stand: Dezember 2026</p>
            )}
            {activeDoc === 'agb' && (
              <p className="mt-1 text-xs text-[#8b89a3]">Stand: Dezember 2026</p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#a9a7be] transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Legal Body */}
        <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-[#cfcde4]">
          {activeDoc === 'impressum' && (
            <div className="space-y-5">
              <section>
                <h3 className="text-base font-semibold text-white">Anbieter</h3>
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
                <h3 className="text-base font-semibold text-white">Kontakt</h3>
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
                <h3 className="text-base font-semibold text-white">Haftung für Inhalte</h3>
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
                <h3 className="text-base font-semibold text-white">Verbraucherstreitbeilegung</h3>
                <p className="mt-1.5">
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">Haftung für Links</h3>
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
                <h3 className="text-base font-semibold text-white">1. Verantwortlicher</h3>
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
                <h3 className="text-base font-semibold text-white">2. Verarbeitete Daten</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-white">Anmeldedaten:</strong> Anzeigename,
                    E-Mail-Adresse und Passwort (das Passwort nur als Hash). Rechtsgrundlage: Art. 6
                    Abs. 1 lit. b DSGVO.
                  </li>
                  <li>
                    Altersbereich (unter 13, 13–15, ab 16) bei der Registrierung, kein genaues Geburtsdatum.
                  </li>
                  <li>
                    Bei Nutzern von 13 bis 15 Jahren: E-Mail-Adresse eines Elternteils zur Einholung der Zustimmung (wird nach der Entscheidung gelöscht).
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
                <h3 className="text-base font-semibold text-white">
                  3. Hosting &amp; Auftragsverarbeiter
                </h3>
                <ul className="mt-2 list-disc space-y-2.5 pl-5">
                  <li>
                    <strong className="text-white">
                      Vercel Inc. (USA) – Hosting der Website und der Web-App (StarYak Chat):
                    </strong>{' '}
                    Bereitstellung und Auslieferung dieser Website und der Web-App; Übermittlung in
                    die USA auf Basis des EU-US Data Privacy Frameworks bzw.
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
                      Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland) bzw.
                      Google LLC (USA) – Google Firebase (Datenbank und Authentifizierung):
                    </strong>{' '}
                    Speicherung von Nutzerkonten, Anmeldedaten und Chat-Inhalten sowie die Anmeldung
                    in der App. Systemnachrichten wie die E-Mail zum Zurücksetzen des Passworts
                    versenden wir über diesen Dienst mit dem Absender no-reply@staryak.chat. Die
                    Datenbank wird in der Google-Cloud-Region London (Vereinigtes Königreich)
                    betrieben. Für das Vereinigte Königreich besteht ein Angemessenheitsbeschluss
                    der Europäischen Kommission (Art. 45 DSGVO). Zugriffe durch Google LLC aus den
                    USA erfolgen auf Basis des EU-US Data Privacy Frameworks bzw. der
                    EU-Standardvertragsklauseln. Weitere Informationen:{' '}
                    <a
                      href="https://firebase.google.com/support/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c4b5fd] underline underline-offset-2"
                    >
                      firebase.google.com/support/privacy
                    </a>
                    .
                  </li>
                  <li>
                    <strong className="text-white">
                      Lark Technologies Pte. Ltd. (Singapur) – E-Mail-Hosting:
                    </strong>{' '}
                    Unser Postfach support@sseasum.eu wird bei Lark Mail betrieben. Wenn du uns
                    schreibst, werden deine Nachricht, deine E-Mail-Adresse und die zugehörigen
                    Metadaten dort verarbeitet und gespeichert. Singapur ist ein Drittland ohne
                    Angemessenheitsbeschluss der EU; die Übermittlung erfolgt auf Grundlage der
                    EU-Standardvertragsklauseln (Art. 46 DSGVO).
                  </li>
                  <li>
                    <strong className="text-white">
                      Freshworks Inc. (USA) – Ticketsystem Freshdesk:
                    </strong>{' '}
                    Support-Anfragen, die per E-Mail eingehen, bearbeiten wir in Freshdesk. Dabei
                    werden deine E-Mail-Adresse, gegebenenfalls dein Name, der Inhalt deiner Anfrage
                    und der Bearbeitungsverlauf verarbeitet. Die Verarbeitung erfolgt nach
                    Möglichkeit auf Servern in der EU; soweit Daten in die USA übermittelt werden,
                    geschieht dies auf Basis des EU-US Data Privacy Frameworks bzw.
                    EU-Standardvertragsklauseln. Weitere Informationen:{' '}
                    <a
                      href="https://www.freshworks.com/privacy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#c4b5fd] underline underline-offset-2"
                    >
                      freshworks.com/privacy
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
                    Die Android-App und die Windows-App von StarYak Chat nutzen dieselben Dienste und Daten wie die Web-App (Firebase, Vercel). Es werden keine zusätzlichen Tracking- oder Analyse-Dienste eingebunden.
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
                <h3 className="text-base font-semibold text-white">4. Cookies</h3>
                <p className="mt-1.5">
                  Wir verwenden nur technisch notwendige Cookies (Login-Sitzung und
                  Sicherheitsfunktionen). Es gibt keine Werbung, kein Tracking und keine
                  Analyse-Tools.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">5. Speicherdauer</h3>
                <p className="mt-1.5">
                  Konto-Daten werden bis zur Kontolöschung gespeichert. Chat-Nachrichten bleiben bis
                  zur Selbstlöschung erhalten. Logfiles werden nach wenigen Tagen gelöscht.
                  Support-Anfragen (E-Mails und Tickets) speichern wir so lange, wie es zur
                  Bearbeitung erforderlich ist, und löschen sie danach, soweit keine gesetzlichen
                  Aufbewahrungspflichten entgegenstehen.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">6. Deine Rechte</h3>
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
                <h3 className="text-base font-semibold text-white">7. Keine Profilerstellung</h3>
                <p className="mt-1.5">
                  Es findet keine automatisierte Entscheidungsfindung und keine Profilerstellung
                  statt.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">
                  8. Einsatz von anny AI (KI-Telefonassistent)
                </h3>
                <p className="mt-1.5">
                  Für unseren 24/7 Kundenservice am Telefon nutzen wir das Produkt anny AI, einen
                  Dienst der anny GmbH, Cäcilienstraße 30, 50667 Köln („anny“). anny AI nimmt
                  Anrufe automatisiert entgegen. Support-Anfragen werden über den KI-Assistenten
                  nicht gestellt oder bearbeitet, sondern ausschließlich per E-Mail. Zu Beginn des
                  Anrufs weist eine Ansage darauf hin, dass du mit einem KI-System sprichst.
                </p>

                <h4 className="mt-4 text-sm font-semibold text-white">
                  Welche Daten werden verarbeitet?
                </h4>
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

                <h4 className="mt-4 text-sm font-semibold text-white">Zweck und Rechtsgrundlage</h4>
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

                <h4 className="mt-4 text-sm font-semibold text-white">Auftragsverarbeitung</h4>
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

                <h4 className="mt-4 text-sm font-semibold text-white">
                  Kein Training von KI-Modellen
                </h4>
                <p className="mt-1.5">
                  Deine Gespräche und Daten werden nicht zum Training, zur Feinabstimmung oder zur
                  sonstigen Verbesserung von KI-Modellen genutzt, die anderen Kunden oder Dritten
                  zugutekämen. Anny stellt das auch gegenüber ihren Unterauftragsverarbeitern
                  vertraglich sicher.
                </p>

                <h4 className="mt-4 text-sm font-semibold text-white">
                  Hinweis zu sensiblen Daten
                </h4>
                <p className="mt-1.5">
                  Bitte nenne am Telefon keine besonders sensiblen Daten (zum Beispiel
                  Gesundheitsdaten), wenn es für dein Anliegen nicht nötig ist. Solltest du es
                  dennoch tun, verarbeiten wir sie nur im Rahmen deines Anliegens und mit erhöhten
                  Schutzmaßnahmen.
                </p>

                <h4 className="mt-4 text-sm font-semibold text-white">Speicherfristen</h4>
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

                <h4 className="mt-4 text-sm font-semibold text-white">
                  Automatisierte Entscheidungen
                </h4>
                <p className="mt-1.5">
                  Der KI-Assistent trifft keine vollautomatisierten Entscheidungen im Sinne von Art.
                  22 DSGVO, die dir gegenüber rechtliche Wirkung entfalten oder dich in ähnlicher
                  Weise erheblich beeinträchtigen. Du kannst jederzeit Kontakt zu uns aufnehmen, um
                  einen Vorgang zu korrigieren. Deine Rechte und die zuständige Aufsichtsbehörde
                  findest du in Abschnitt 6.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">9. Kinder und Jugendliche</h3>
                <p className="mt-1.5">
                  StarYak Chat ist ab 13 Jahren nutzbar. Nutzer unter 16 Jahren benötigen die
                  Zustimmung eines Erziehungsberechtigten (Art. 8 DSGVO). Dafür fragen wir bei der
                  Registrierung den Altersbereich (unter 13, 13–15, ab 16) ab, aber kein genaues
                  Geburtsdatum. Bei 13- bis 15-Jährigen verarbeiten wir zusätzlich die E-Mail-Adresse
                  eines Elternteils, um die Zustimmung per Bestätigungslink einzuholen. Diese
                  Adresse wird nach der Entscheidung gelöscht. Wird die Zustimmung abgelehnt oder
                  nicht innerhalb von 7 Tagen erteilt, löschen wir das Konto und alle zugehörigen
                  Daten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b und lit. a, Art. 8 DSGVO. Der
                  Gaming-Modus ist erst ab 16 Jahren verfügbar.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">10. Änderungen</h3>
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
                <h3 className="text-base font-semibold text-white">§ 1 Geltungsbereich</h3>
                <p className="mt-1.5">
                  Diese AGB gelten für die Nutzung von StarYak Chat unter staryak.chat. Anbieter ist
                  Alessio Leone, StarYak Studios Entwicklungen, Watzmannstr. 20, 90471 Nürnberg.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 2 Leistungsumfang</h3>
                <p className="mt-1.5">
                  StarYak Chat ist eine kostenlose Chat-Web-App, die im Browser genutzt wird. Es
                  besteht kein Anspruch auf bestimmte Funktionen. Die App wird „wie besehen“
                  bereitgestellt. Eine Verfügbarkeit von 100 % wird nicht zugesichert. Der 24/7
                  Kundenservice am Telefon wird von einem KI-Assistenten betreut: Seine Auskünfte
                  können unrichtig oder unvollständig sein und sind keine verbindlichen Zusagen.
                  Optional steht ab 16 Jahren ein Gaming-Modus mit Servern, Kanälen und Sprachräumen
                  zur Verfügung, der jederzeit abgeschaltet werden kann.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 3 Registrierung und Konto</h3>
                <p className="mt-1.5">
                  Die Nutzung ist ab 13 Jahren erlaubt. Nutzer unter 16 Jahren benötigen die
                  Zustimmung eines Erziehungsberechtigten, die wir per E-Mail einholen. Der
                  Gaming-Modus ist erst ab 16 Jahren verfügbar. Bei falschen Altersangaben oder
                  fehlender Zustimmung können wir das Konto sperren oder löschen. Für die Nutzung ist
                  ein Konto mit Name und E-Mail-Adresse nötig. Die Angaben müssen zutreffend sein.
                  Zugangsdaten sind geheim zu halten. Jede Person darf nur ein eigenes Konto nutzen.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 4 Pflichten der Nutzer</h3>
                <p className="mt-1.5">
                  Die App darf nicht für rechtswidrige Inhalte oder Handlungen genutzt werden. Dazu
                  zählen insbesondere Beleidigungen, Bedrohungen, Spam und das Verbreiten von
                  Schadsoftware. Angriffe auf die App oder andere Nutzer sind untersagt.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 5 Haftung</h3>
                <p className="mt-1.5">
                  Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von
                  Leben, Körper oder Gesundheit sowie nach dem Produkthaftungsgesetz. Bei leichter
                  Fahrlässigkeit haften wir nur bei Verletzung wesentlicher Vertragspflichten und
                  begrenzt auf den vorhersehbaren, typischen Schaden. Im Übrigen ist die Haftung
                  ausgeschlossen, soweit gesetzlich zulässig.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">
                  § 6 Beendigung und Sperrung
                </h3>
                <p className="mt-1.5">
                  Du kannst dein Konto jederzeit löschen oder per E-Mail die Löschung verlangen. Bei
                  Verstößen gegen diese AGB können wir Konten sperren oder löschen.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 7 Änderungen</h3>
                <p className="mt-1.5">
                  Wir können die App und diese AGB anpassen, wenn dafür ein sachlicher Grund
                  besteht. Wesentliche Änderungen kündigen wir in der App oder per E-Mail an.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 8 Schlussbestimmungen</h3>
                <p className="mt-1.5">
                  Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts. Zwingende
                  Verbraucherschutzvorschriften des Landes, in dem du lebst, bleiben unberührt.
                  Sollte eine Bestimmung unwirksam sein, bleibt die Wirksamkeit der übrigen
                  Bestimmungen unberührt.
                </p>
              </section>

              <section>
                <h3 className="text-base font-semibold text-white">§ 9 Verbraucherstreitbeilegung</h3>
                <p className="mt-1.5">
                  Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle teilzunehmen.
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end border-t border-white/[0.08] bg-[#10101a] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-full bg-[#7c5cff] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6c4dff]"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}
