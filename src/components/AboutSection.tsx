import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import studioWorkspaceImg from '../assets/images/staryak_studio_workspace.webp';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="ueber-uns" className="border-b border-white/[0.08] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Studio Narrative + Tech Stack + TikTok Link */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
                Über das Studio
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#f4f3fb] sm:text-4xl">
                Moderne Technologien, klare Sicherheit &amp; echte Leidenschaft für Software
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#a9a7be]">
                <strong className="font-semibold text-[#f4f3fb]">
                  StarYak Studios Entwicklungen – Apps, Software &amp; Mehr
                </strong>{' '}
                steht für kreative, zugängliche Software-Entwicklung. Unser Ziel ist
                es, digitale Anwendungen zu erschaffen, die im Alltag sofort funktionieren – sauber
                gestaltet, sicher und respektvoll im Umgang mit Nutzerdaten.
              </p>

              <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-5">
                <div>
                  <dt className="text-xs text-[#8b89a3]">Hosting</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#f4f3fb]">Vercel</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8b89a3]">Echtzeit &amp; Auth</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#f4f3fb]">Supabase</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8b89a3]">Standort</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#f4f3fb]">Nürnberg, DE</dd>
                </div>
              </dl>
            </div>

            {/* Social Media & Updates Card */}
            <div className="mt-8 rounded-2xl border border-white/[0.1] bg-[#101018] p-6">
              <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
                Social Media &amp; Updates
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-[#f4f3fb]">
                StarYak Studios auf TikTok &amp; YouTube
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a9a7be]">
                Begleite unsere Entwicklung hinter den Kulissen: neue Features, Design-Einblicke,
                App-Previews und Neuigkeiten rund um unsere Software-Projekte.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href="https://www.tiktok.com/@staryakofficiall"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="StarYak Studios auf TikTok öffnen (@staryakofficiall)"
                  className="flex items-center justify-between gap-4 rounded-full border border-white/[0.1] bg-[#161622] px-4 py-3 transition-colors duration-150 hover:border-[#7c5cff]/60 hover:bg-[#1b1b29]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#7c5cff]/15 text-[#c4b5fd]">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#f4f3fb]">TikTok</p>
                      <p className="font-mono text-xs text-[#a78bfa]">@staryakofficiall</p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#7c5cff] px-3 py-1.5 text-xs font-semibold text-white">
                    <span>Folgen</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href="https://www.youtube.com/@sseasum"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="StarYak Studios auf YouTube öffnen (@sseasum)"
                  className="flex items-center justify-between gap-4 rounded-full border border-white/[0.1] bg-[#161622] px-4 py-3 transition-colors duration-150 hover:border-[#7c5cff]/60 hover:bg-[#1b1b29]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#7c5cff]/15 text-[#c4b5fd]">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#f4f3fb]">YouTube</p>
                      <p className="font-mono text-xs text-[#a78bfa]">@sseasum</p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#7c5cff] px-3 py-1.5 text-xs font-semibold text-white">
                    <span>Abonnieren</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Studio Visual Asset */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101018]">
              {!imgError ? (
                <img
                  src={studioWorkspaceImg}
                  alt="Illustration eines Entwickler-Arbeitsplatzes"
                  width={1200}
                  height={896}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#16142a] to-[#0b0b12] p-8 text-center">
                  <Code2 className="h-10 w-10 text-[#a78bfa]" aria-hidden="true" />
                  <p className="mt-3 text-base font-semibold text-[#f4f3fb]">
                    StarYak Studios Entwicklungen
                  </p>
                  <p className="mt-1 text-sm text-[#a9a7be]">
                    Software-Design &amp; Web-Engineering
                  </p>
                </div>
              )}

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080c]/90 via-[#08080c]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-xs text-[#c4b5fd]">
                  Vercel · Supabase · Datenschutz zuerst
                </p>
                <p className="mt-1 text-sm font-medium text-[#f4f3fb]">
                  Entwickelt für Geschwindigkeit, Klarheit und echte Alltagstauglichkeit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
