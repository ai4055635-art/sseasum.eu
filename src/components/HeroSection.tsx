import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Download, Lock, Send, ShieldCheck, Zap } from 'lucide-react';
import { StarYakLogo } from './StarYakLogo';

interface PreviewMessage {
  id: string;
  sender: 'in' | 'out';
  author: string;
  text: string;
  time: string;
}

type ChannelKey = 'allgemein' | 'datenschutz';

const INITIAL_CHANNELS: Record<ChannelKey, PreviewMessage[]> = {
  allgemein: [
    {
      id: 'a1',
      sender: 'in',
      author: 'Beispiel',
      text: 'Der Wiederherstellungsschlüssel ist nur zum Zurücksetzen des Passworts da.',
      time: '18:40',
    },
    {
      id: 'a2',
      sender: 'out',
      author: 'Du',
      text: 'Wie funktioniert das Zurücksetzen mit dem Schlüssel?',
      time: '18:41',
    },
    {
      id: 'a3',
      sender: 'in',
      author: 'Beispiel',
      text: 'Benutzernamen eingeben, dann Wiederherstellungsschlüssel eingeben. Danach kannst du das Passwort zurücksetzen.',
      time: '18:41',
    },
  ],
  datenschutz: [
    {
      id: 'd1',
      sender: 'in',
      author: 'Beispiel',
      text: 'Nur technisch notwendige Cookies für deine Login-Sitzung.',
      time: '18:38',
    },
    {
      id: 'd2',
      sender: 'out',
      author: 'Du',
      text: 'Werden Analyse-Tools oder Tracker geladen?',
      time: '18:39',
    },
    {
      id: 'd3',
      sender: 'in',
      author: 'Beispiel',
      text: 'Nein. Keine Werbung, kein Tracking, keine Profilerstellung.',
      time: '18:39',
    },
  ],
};

const QUICK_PROMPTS = [
  'Wie setze ich mein Passwort zurück?',
  'Wofür ist der Wiederherstellungsschlüssel?',
];

interface HeroSectionProps {
  onNavigate: (href: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [channel, setChannel] = useState<ChannelKey>('allgemein');
  const [messagesByChannel, setMessagesByChannel] = useState(INITIAL_CHANNELS);
  const [draft, setDraft] = useState('');

  const activeMessages = messagesByChannel[channel];

  const appendPreviewMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const userMsg: PreviewMessage = {
      id: `u-${Date.now()}`,
      sender: 'out',
      author: 'Du (Vorschau)',
      text: trimmed,
      time: timeStr,
    };

    const lower = trimmed.toLowerCase();
    const replyText =
      lower.includes('schlüssel') || lower.includes('passwort') || lower.includes('zurücksetzen') || lower.includes('benutzername')
        ? 'Der Wiederherstellungsschlüssel ist nur zum Zurücksetzen des Passworts da: Benutzernamen eingeben, dann Wiederherstellungsschlüssel eingeben. Dann kannst du das Passwort zurücksetzen.'
        : 'Der Chat läuft direkt im Browser auf staryak.chat mit Freebuff & Supabase.';

    const replyMsg: PreviewMessage = {
      id: `r-${Date.now() + 1}`,
      sender: 'in',
      author: 'Beispiel',
      text: replyText,
      time: timeStr,
    };

    setMessagesByChannel((prev) => ({
      ...prev,
      [channel]: [...prev[channel].slice(-4), userMsg, replyMsg],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    appendPreviewMessage(draft);
    setDraft('');
  };

  return (
    <section id="top" className="relative border-b border-white/[0.08]">
      <div className="studio-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(124,92,255,0.16),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
              StarYak Studios Entwicklungen
            </p>

            <h1 className="mt-4 max-w-xl text-balance text-4xl font-extrabold tracking-tight text-[#f4f3fb] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              Apps &amp; Software,{' '}
              <span className="bg-gradient-to-r from-[#c4b5fd] via-[#8b6bff] to-[#60a5fa] bg-clip-text text-transparent">
                die einfach funktionieren.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a9a7be] sm:text-lg">
              Wir entwickeln schnelle Web- und Mobile-Apps mit Fokus auf klare
              Benutzerfreundlichkeit und kompromisslosen Datenschutz – komplett ohne Werbung oder
              unnötiges Tracking.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://staryak.chat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#7c5cff] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6c4dff]"
              >
                <span>StarYak Chat öffnen</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/downloads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/downloads');
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#f4f3fb] transition-colors duration-150 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Downloads</span>
              </a>
              <a
                href="#projekte"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#projekte');
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#f4f3fb] transition-colors duration-150 hover:bg-white/[0.07]"
              >
                <span>Projekte entdecken</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Clean unboxed proof strip */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              <div>
                <dt className="text-xs text-[#8b89a3]">Verfügbarkeit</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#f4f3fb]">
                  <Zap className="h-4 w-4 shrink-0 text-[#a78bfa]" aria-hidden="true" />
                  <span>Sofort im Browser</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#8b89a3]">Monetarisierung</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#f4f3fb]">
                  <Check className="h-4 w-4 shrink-0 text-[#4be3a0]" aria-hidden="true" />
                  <span>Keine Werbung</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#8b89a3]">Datenschutz</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#f4f3fb]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#4be3a0]" aria-hidden="true" />
                  <span>Kein Tracking</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive StarYak Chat Product Showcase */}
          <div className="flex flex-col lg:col-span-6">
            <p className="mb-2 text-xs font-medium text-[#8b89a3]">
              Beispiel-Vorschau – kein echter Chat
            </p>
            <div className="flex flex-1 flex-col overflow-hidden rounded-full border border-white/[0.12] bg-[#0e0e16]">
              {/* Window Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#13131d] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] p-1">
                    <StarYakLogo className="h-full w-full" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-tight text-[#f4f3fb]">
                      StarYak Chat
                    </p>
                    <p className="font-mono text-[11px] text-[#8b89a3]">
                      staryak.chat · Interaktive Vorschau
                    </p>
                  </div>
                </div>

                {/* Channel Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Chat-Kanal Vorschau"
                  className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#08080c] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={channel === 'allgemein'}
                    onClick={() => setChannel('allgemein')}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      channel === 'allgemein'
                        ? 'bg-[#7c5cff] text-white'
                        : 'text-[#a9a7be] hover:text-white'
                    }`}
                  >
                    #allgemein
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={channel === 'datenschutz'}
                    onClick={() => setChannel('datenschutz')}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      channel === 'datenschutz'
                        ? 'bg-[#7c5cff] text-white'
                        : 'text-[#a9a7be] hover:text-white'
                    }`}
                  >
                    #datenschutz
                  </button>
                </div>
              </div>

              {/* Message Feed */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div className="space-y-3" aria-live="polite">
                  {activeMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.sender === 'out' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div className="mb-1 flex items-center gap-2 text-[11px] text-[#8b89a3]">
                        <span>{msg.author}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{msg.time}</span>
                      </div>
                      <div
                        className={`max-w-[85%] rounded-full px-3.5 py-2.5 text-sm leading-relaxed ${
                          msg.sender === 'out'
                            ? 'bg-[#7c5cff] text-white'
                            : 'border border-white/[0.08] bg-[#161622] text-[#e8e7f4]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Test Prompts + Composer */}
                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#8b89a3]">Schnell testen:</span>
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => appendPreviewMessage(prompt)}
                        className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[#d8d6eb] transition-colors hover:border-[#7c5cff]/60 hover:bg-white/[0.07]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <label htmlFor="hero-chat-preview" className="sr-only">
                      Testnachricht eingeben
                    </label>
                    <input
                      id="hero-chat-preview"
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Nachricht in der Vorschau testen …"
                      maxLength={140}
                      className="min-h-[42px] flex-1 rounded-full border border-white/[0.12] bg-[#08080c] px-3.5 text-sm text-[#f4f3fb] placeholder:text-[#6f6d87] focus:border-[#7c5cff] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Vorschau-Nachricht senden"
                      className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#7c5cff] text-white transition-colors hover:bg-[#6c4dff] disabled:opacity-40"
                      disabled={!draft.trim()}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#8b89a3]">
                    <span className="flex items-center gap-1.5">
                      <Lock className="h-3 w-3 text-[#4be3a0]" aria-hidden="true" />
                      <span>HTTPS · Nur notwendige Cookies</span>
                    </span>
                    <a
                      href="https://staryak.chat"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#a78bfa] hover:text-white hover:underline"
                    >
                      Live-App öffnen →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
