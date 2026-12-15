import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';

interface SupportSectionProps {
  selectedTopic: string;
}

const TOPICS = [
  'Support-Anfrage zu StarYak Chat',
  'App-Idee / Feedback',
  'Kontolöschung',
  'Datenschutz-Auskunft',
  'Sonstiges Anliegen',
];

export function SupportSection({ selectedTopic }: SupportSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedTopic && TOPICS.includes(selectedTopic)) {
      setTopic(selectedTopic);
    }
  }, [selectedTopic]);

  const copyValue = async (value: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2200);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const formattedBody = `Thema: ${topic}\nName: ${name.trim()}\nE-Mail: ${email.trim()}\n\nNachricht:\n${message.trim()}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Bitte gib deinen Namen an.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Bitte gib eine gültige E-Mail-Adresse an.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Bitte beschreibe dein Anliegen kurz (mindestens 8 Zeichen).');
      return;
    }

    setSubmitted(true);
    const mailtoUrl = `mailto:support@sseasum.eu?subject=${encodeURIComponent(
      `[StarYak Studios] ${topic}`
    )}&body=${encodeURIComponent(formattedBody)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="kundenservice" className="border-b border-white/[0.08] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
            Hilfe &amp; Erreichbarkeit
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#f4f3fb] sm:text-4xl">
            Kundenservice &amp; Kontakt
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#a9a7be]">
            Hast du Fragen zu StarYak Chat, technisches Feedback oder ein allgemeines Anliegen?
            Unser E-Mail-Support ist täglich von 15:00 bis 19:30 Uhr erreichbar, unser telefonischer
            Kundenservice rund um die Uhr.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Email Support Card */}
            <article className="rounded-2xl border border-white/[0.1] bg-[#101018] p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#c4b5fd]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-[#a78bfa] tabular-nums">
                  Mo–So · 15:00–19:30 Uhr
                </span>
              </div>

              <p className="mt-5 text-xs font-semibold tracking-wider text-[#8b89a3] uppercase">
                E-Mail Support
              </p>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <a
                  href="mailto:support@sseasum.eu"
                  className="text-xl font-bold tracking-tight text-[#f4f3fb] underline decoration-[#7c5cff]/60 underline-offset-4 transition-colors hover:text-[#c4b5fd]"
                >
                  support@sseasum.eu
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('support@sseasum.eu', 'email')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[#d8d6eb] transition-colors hover:bg-white/[0.08]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4be3a0]" aria-hidden="true" />
                      <span>Kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kopieren</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#a9a7be]">
                Für Support-Anfragen, Kontolöschungen, Datenschutz-Auskünfte und Feedback erreichst
                du uns direkt per E-Mail.
              </p>
            </article>

            {/* 24/7 Phone Card */}
            <article className="rounded-2xl border border-white/[0.1] bg-[#101018] p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#c4b5fd]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-[#a78bfa] tabular-nums">
                  24/7 Kundenservice
                </span>
              </div>

              <p className="mt-5 text-xs font-semibold tracking-wider text-[#8b89a3] uppercase">
                Telefon (anny AI)
              </p>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                <a
                  href="tel:+4922194899503"
                  className="font-display text-2xl font-extrabold tracking-tight text-[#f4f3fb] tabular-nums transition-colors hover:text-[#c4b5fd]"
                >
                  0221 94899503
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('0221 94899503', 'phone')}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[#d8d6eb] transition-colors hover:bg-white/[0.08]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4be3a0]" aria-hidden="true" />
                      <span>Kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Kopieren</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#8b89a3]">
                Der Kundenservice am Telefon wird von einem KI-Assistenten (anny AI) betreut.
                Details findest du in der Datenschutzerklärung. Support-Anfragen stellst du bitte
                per E-Mail, der KI-Assistent nimmt sie nicht entgegen. Er kann sich irren, seine
                Auskünfte sind unverbindlich.
              </p>
            </article>
          </div>

          {/* Interactive Contact / Request Composer */}
          <div className="rounded-2xl border border-white/[0.1] bg-[#101018] p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold tracking-tight text-[#f4f3fb]">
              Direktnachricht an den Support
            </h3>
            <p className="mt-1.5 text-sm text-[#a9a7be]">
              Bereite deine E-Mail an{' '}
              <span className="font-mono text-[#c4b5fd]">support@sseasum.eu</span> strukturiert
              vor. Beim Absenden öffnet sich dein E-Mail-Programm mit allen Angaben.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-full border border-[#4be3a0]/30 bg-[#4be3a0]/10 p-5">
                <p className="text-sm font-semibold text-[#7df0bd]">
                  Anfrage vorbereitet – dein E-Mail-Client wurde geöffnet.
                </p>
                <p className="mt-1.5 text-sm text-[#d8d6eb]">
                  Falls sich kein E-Mail-Programm geöffnet hat, kannst du den vorbereiteten Text
                  einfach kopieren und direkt an{' '}
                  <a
                    href="mailto:support@sseasum.eu"
                    className="font-semibold underline underline-offset-2"
                  >
                    support@sseasum.eu
                  </a>{' '}
                  senden.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => copyValue(formattedBody, 'draft')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#7c5cff] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6c4dff]"
                  >
                    {copiedField === 'draft' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Nachrichtentext kopiert</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Nachrichtentext kopieren</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-white/[0.14] px-4 py-2 text-xs font-semibold text-[#f4f3fb] transition-colors hover:bg-white/[0.06]"
                  >
                    Neue Anfrage verfassen
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="support-name"
                      className="block text-xs font-medium text-[#d8d6eb]"
                    >
                      Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dein Name"
                      className="mt-1.5 min-h-[42px] w-full rounded-full border border-white/[0.12] bg-[#08080c] px-3.5 text-sm text-[#f4f3fb] placeholder:text-[#6f6d87] focus:border-[#7c5cff] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="support-email"
                      className="block text-xs font-medium text-[#d8d6eb]"
                    >
                      E-Mail-Adresse
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@beispiel.de"
                      className="mt-1.5 min-h-[42px] w-full rounded-full border border-white/[0.12] bg-[#08080c] px-3.5 text-sm text-[#f4f3fb] placeholder:text-[#6f6d87] focus:border-[#7c5cff] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="support-topic"
                    className="block text-xs font-medium text-[#d8d6eb]"
                  >
                    Thema
                  </label>
                  <select
                    id="support-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-full border border-white/[0.12] bg-[#08080c] px-3.5 text-sm text-[#f4f3fb] focus:border-[#7c5cff] focus:outline-none"
                  >
                    {TOPICS.map((item) => (
                      <option key={item} value={item} className="bg-[#101018]">
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="support-message"
                    className="block text-xs font-medium text-[#d8d6eb]"
                  >
                    Nachricht
                  </label>
                  <textarea
                    id="support-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Worum geht es?"
                    className="mt-1.5 w-full rounded-full border border-white/[0.12] bg-[#08080c] p-3.5 text-sm text-[#f4f3fb] placeholder:text-[#6f6d87] focus:border-[#7c5cff] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#fca5a5]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#8b89a3]">
                    Antwortzeiten: täglich 15:00–19:30 Uhr
                  </span>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#7c5cff] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6c4dff]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>E-Mail-Entwurf öffnen</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
