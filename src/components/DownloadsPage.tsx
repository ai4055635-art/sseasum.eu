import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Download,
  Monitor,
  Smartphone,
  Terminal,
} from 'lucide-react';

interface DownloadsPageProps {
  onNavigateHome: () => void;
}

interface DownloadItem {
  id: 'android' | 'windows' | 'linux' | 'ios';
  name: string;
  platform: string;
  status: 'available' | 'soon';
  statusLabel: string;
  description: string;
  note?: string;
  ctaLabel: string;
  href?: string;
}

const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: 'android',
    name: 'Android',
    platform: 'APK · Mobile App',
    status: 'available',
    statusLabel: 'Verfügbar',
    description:
      'Nutze StarYak Chat als eigenständige Android-App auf deinem Smartphone – direkt über staryak.chat bereitgestellt.',
    note: 'Auf Android muss die Installation aus unbekannten Quellen erlaubt werden.',
    ctaLabel: 'Android-App laden',
    href: 'https://staryak.chat',
  },
  {
    id: 'windows',
    name: 'Windows',
    platform: 'Desktop-App · Windows',
    status: 'available',
    statusLabel: 'Verfügbar',
    description:
      'StarYak Chat als schlanke Desktop-App für Windows – mit denselben Funktionen wie im Browser.',
    note: 'Falls Windows warnt: Weitere Informationen → Trotzdem ausführen.',
    ctaLabel: 'Windows-App laden',
    href: 'https://staryak.chat',
  },
  {
    id: 'linux',
    name: 'Linux',
    platform: 'Desktop · Linux',
    status: 'soon',
    statusLabel: 'Kommt bald',
    description:
      'Eine native Linux-Version befindet sich in Vorbereitung. Bis dahin kannst du StarYak Chat jederzeit im Browser nutzen.',
    ctaLabel: 'Kommt bald',
  },
  {
    id: 'ios',
    name: 'iOS',
    platform: 'iPhone & iPad',
    status: 'available',
    statusLabel: 'Verfügbar',
    description:
      'StarYak Chat als iOS-Profil für iPhone und iPad – direkt über www.staryak.chat/iosdown installierbar.',
    note: 'In Safari öffnen, Profil laden und in den iOS-Einstellungen unter „Profil geladen“ installieren.',
    ctaLabel: 'iOS-Profil laden',
    href: 'https://www.staryak.chat/iosdown',
  },
];

function OsIcon({ id }: { id: DownloadItem['id'] }) {
  if (id === 'windows') {
    return <Monitor className="h-5 w-5" aria-hidden="true" />;
  }
  if (id === 'linux') {
    return <Terminal className="h-5 w-5" aria-hidden="true" />;
  }
  return <Smartphone className="h-5 w-5" aria-hidden="true" />;
}

export function DownloadsPage({ onNavigateHome }: DownloadsPageProps) {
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
            onNavigateHome();
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-1.5 text-sm font-medium text-[#d8d6eb] transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Zurück zur Startseite</span>
        </a>

        <div className="mt-8 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
            StarYak Chat · Downloads
          </p>
          <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-[#f4f3fb] sm:text-5xl">
            StarYak Chat für dein System
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#a9a7be] sm:text-lg">
            Läuft auf Freebuff mit Supabase – schnell, klar und ohne Werbung. Wähle dein
            Betriebssystem oder starte direkt im Browser unter{' '}
            <a
              href="https://staryak.chat"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[#c4b5fd] underline underline-offset-4 hover:text-white"
            >
              staryak.chat
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DOWNLOAD_ITEMS.map((item) => {
            const isAvailable = item.status === 'available';

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-colors ${
                  isAvailable
                    ? 'border-[#7c5cff]/35 bg-[#10101a] hover:border-[#7c5cff]/60'
                    : 'border-white/[0.1] bg-[#101018]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${
                          isAvailable
                            ? 'border-[#7c5cff]/35 bg-[#7c5cff]/15 text-[#c4b5fd]'
                            : 'border-white/[0.1] bg-white/[0.04] text-[#8b89a3]'
                        }`}
                      >
                        <OsIcon id={item.id} />
                      </span>
                      <div className="text-xs text-[#a9a7be]">
                        <span
                          className={`font-semibold ${
                            isAvailable ? 'text-[#4be3a0]' : 'text-[#fbbf24]'
                          }`}
                        >
                          {item.statusLabel}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono text-[#8b89a3]">{item.platform}</span>
                      </div>
                    </div>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#f4f3fb]">
                    {item.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a9a7be]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  {isAvailable && item.href ? (
                    <div className="space-y-3">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#7c5cff] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6c4dff]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{item.ctaLabel}</span>
                      </a>
                      {item.note && (
                        <p className="text-xs leading-relaxed text-[#8b89a3]">{item.note}</p>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#8b89a3]"
                    >
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      <span>{item.ctaLabel}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Browser Alternative Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/[0.1] bg-[#101018] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[#f4f3fb]">
              Ohne Installation direkt im Browser
            </h2>
            <p className="mt-1 text-sm text-[#a9a7be]">
              Freebuff &amp; Supabase
            </p>
          </div>
          <a
            href="https://staryak.chat"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#f4f3fb] transition-colors hover:bg-white/[0.08]"
          >
            <span>StarYak Chat öffnen</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
