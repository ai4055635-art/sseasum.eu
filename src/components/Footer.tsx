interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      {/* Rechtliches Section */}
      <section id="rechtliches" className="border-b border-white/[0.08] py-16 md:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
              Transparenz &amp; Pflichtangaben
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#f4f3fb] sm:text-3xl">
              Rechtliches
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a9a7be]">
              Alle gesetzlichen Informationen, unsere Datenschutzerklärung sowie die
              Nutzungsbedingungen für StarYak Chat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/impressum"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/impressum');
              }}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2 text-sm font-semibold text-[#f4f3fb] transition-colors hover:bg-white/[0.08]"
            >
              Impressum
            </a>
            <a
              href="/datenschutz"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/datenschutz');
              }}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2 text-sm font-semibold text-[#f4f3fb] transition-colors hover:bg-white/[0.08]"
            >
              Datenschutz
            </a>
            <a
              href="/agb"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/agb');
              }}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-2 text-sm font-semibold text-[#f4f3fb] transition-colors hover:bg-white/[0.08]"
            >
              AGB
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#06060a] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold text-[#f4f3fb]">
              © 2026 StarYak Studios Entwicklungen
            </p>
            <p className="mt-1 text-xs text-[#8b89a3]">
              Apps, Software &amp; Mehr · Hosting: Vercel
            </p>
          </div>

          <nav aria-label="Footer-Navigation" className="flex flex-wrap items-center gap-3 text-sm">
            <a
              href="/impressum"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/impressum');
              }}
              className="text-[#a9a7be] transition-colors hover:text-[#f4f3fb]"
            >
              Impressum
            </a>
            <span aria-hidden="true" className="text-[#6f6d87]">
              ·
            </span>
            <a
              href="/datenschutz"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/datenschutz');
              }}
              className="text-[#a9a7be] transition-colors hover:text-[#f4f3fb]"
            >
              Datenschutz
            </a>
            <span aria-hidden="true" className="text-[#6f6d87]">
              ·
            </span>
            <a
              href="/agb"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/agb');
              }}
              className="text-[#a9a7be] transition-colors hover:text-[#f4f3fb]"
            >
              AGB
            </a>
            <span aria-hidden="true" className="ml-1 text-[#6f6d87]">
              |
            </span>
            <a
              href="/downloads"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/downloads');
              }}
              className="text-[#a9a7be] transition-colors hover:text-[#f4f3fb]"
            >
              Downloads
            </a>
            <span aria-hidden="true" className="text-[#6f6d87]">
              ·
            </span>
            <a
              href="/#kundenservice"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/#kundenservice');
              }}
              className="text-[#a9a7be] transition-colors hover:text-[#f4f3fb]"
            >
              Kontakt
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
