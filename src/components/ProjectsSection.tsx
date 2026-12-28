import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Code2, Download, MessageSquare, Smartphone } from 'lucide-react';

type ProjectStatus = 'all' | 'live' | 'plan' | 'idea';

interface ProjectsSectionProps {
  onRequestTopic: (topic: string) => void;
  onNavigate: (href: string) => void;
}

const FILTERS: { id: ProjectStatus; label: string }[] = [
  { id: 'all', label: 'Alle Projekte' },
  { id: 'live', label: 'Live' },
  { id: 'plan', label: 'In Planung' },
  { id: 'idea', label: 'Konzeptphase' },
];

export function ProjectsSection({ onRequestTopic, onNavigate }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectStatus>('all');

  const showChat = filter === 'all' || filter === 'live';
  const showTools = filter === 'all' || filter === 'plan';
  const showMobile = filter === 'all' || filter === 'idea';

  return (
    <section id="projekte" className="border-b border-white/[0.08] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
              Portfolio &amp; Entwicklungen
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#f4f3fb] sm:text-4xl">
              Unsere Projekte
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#a9a7be]">
              Entdecke unsere aktuellen Web-Anwendungen und wirf einen Blick auf das, was als
              Nächstes entsteht.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Projekte nach Status filtern"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-full border border-white/[0.08] bg-[#101018] p-1"
          >
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  filter === item.id
                    ? 'bg-[#7c5cff] text-white'
                    : 'text-[#a9a7be] hover:text-[#f4f3fb]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {showChat && (
            <article
              className={`flex flex-col justify-between rounded-2xl border border-[#7c5cff]/35 bg-[#10101a] p-6 sm:p-8 ${
                filter === 'all' ? 'lg:col-span-2 lg:row-span-2' : 'lg:col-span-3'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-[#7c5cff]/35 bg-[#7c5cff]/15 text-[#c4b5fd]">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="text-xs text-[#a9a7be]">
                      <span className="font-semibold text-[#4be3a0]">Kostenlos &amp; Live</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono text-[#a78bfa]">staryak.chat</span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#f4f3fb] sm:text-3xl">
                  StarYak Chat
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#a9a7be]">
                  Kostenlose, sichere Echtzeit-Chat-Web-App direkt im Browser. Gehostet über Freebuff
                  und gestützt auf Supabase – komplett ohne Werbung, Tracking oder Analyse-Tools.
                </p>

                <p className="mt-4 text-xs font-medium text-[#8b89a3]">
                  Echtzeit · Im Browser · Android · Windows · Linux (bald) · iOS (bald) · Kostenlos · Ohne Werbung
                </p>
              </div>

              {/* Clean Hairline Feature List (no nested cards inside cards) */}
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4be3a0]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#f4f3fb]">Direkt im Browser</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#a9a7be]">
                        PC und mobile Endgeräte – direkt im Browser, ohne Installation.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4be3a0]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#f4f3fb]">Schneller Start</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#a9a7be]">
                        Konto mit Name und E-Mail-Adresse, danach geht es sofort los.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4be3a0]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#f4f3fb]">Respektvoll mit Daten</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#a9a7be]">
                        Nur notwendige Cookies – keine Werbung, keine Analyse-Tools.
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="https://staryak.chat"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#7c5cff] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6c4dff]"
                    >
                      <span>Jetzt im Browser starten</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="/downloads"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/downloads');
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#f4f3fb] transition-colors duration-150 hover:bg-white/[0.08]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Downloads (Android, Windows, Linux &amp; iOS bald)</span>
                    </a>
                  </div>
                  <p className="max-w-2xl text-xs leading-relaxed text-[#8b89a3]">
                    Falls Windows warnt: Weitere Informationen → Trotzdem ausführen. Auf Android muss die Installation aus unbekannten Quellen erlaubt werden.
                  </p>
                </div>
              </div>
            </article>
          )}

          {showTools && (
            <article className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#101018] p-6 transition-colors hover:border-white/[0.18]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#c4b5fd]">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="text-xs text-[#a9a7be]">
                    <span className="font-semibold text-[#c4b5fd]">In Planung</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono text-[#8b89a3]">Cloud &amp; Browser</span>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#f4f3fb]">
                  Web- &amp; Produktivitäts-Tools
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a9a7be]">
                  Kommende digitale Helfer und schlanke Web-Anwendungen für den Alltag – schnell
                  aufrufbar auf Smartphone, Tablet und PC ohne komplizierte Installation.
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4 text-xs text-[#8b89a3]">
                Web-Apps · Datenschutzfreundlich
              </div>
            </article>
          )}

          {showMobile && (
            <article className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#101018] p-6 transition-colors hover:border-white/[0.18]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#fbbf24]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="text-xs text-[#a9a7be]">
                    <span className="font-semibold text-[#fbbf24]">Konzeptphase</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono text-[#8b89a3]">iOS &amp; Android</span>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#f4f3fb]">
                  Mobile Apps &amp; Mehr
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a9a7be]">
                  Neue App-Ideen für unterwegs befinden sich in der Entwicklung. Hast du einen
                  Wunsch oder eine Idee? Schreib uns ganz unkompliziert!
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => onRequestTopic('App-Idee / Feedback')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c4b5fd] transition-colors hover:text-white"
                >
                  <span>Idee per E-Mail einreichen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
