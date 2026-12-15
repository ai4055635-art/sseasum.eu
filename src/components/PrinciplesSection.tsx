const PRINCIPLES = [
  {
    num: '01',
    title: 'Schnell',
    description:
      'Web-Apps, die ohne Installation sofort im Browser laufen – auf Smartphone, Tablet und PC.',
  },
  {
    num: '02',
    title: 'Klar',
    description:
      'Aufgeräumte Oberflächen und verständliche Abläufe statt unnötiger Funktionsflut.',
  },
  {
    num: '03',
    title: 'Kein Tracking',
    description:
      'Nur technisch notwendige Cookies, keine Werbung und keine Analyse-Tools.',
  },
  {
    num: '04',
    title: 'Direkter Support',
    description:
      'Erreichbar per E-Mail für alle Anliegen – persönlich, transparent und direkt.',
  },
];

export function PrinciplesSection() {
  return (
    <section className="border-b border-white/[0.08] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase">
            Unser Anspruch
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#f4f3fb] sm:text-4xl">
            Gebaut für den Alltag.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#a9a7be]">
            Schnell aufrufbar, klar gestaltet und respektvoll im Umgang mit deinen Daten.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.num}
              className={`py-6 sm:px-6 ${
                idx === 0 ? 'sm:pl-0' : ''
              } ${idx === 2 ? 'sm:border-t sm:border-white/[0.08] sm:pl-0 lg:border-t-0 lg:pl-6' : ''} ${
                idx === 3 ? 'sm:border-t sm:border-white/[0.08] lg:border-t-0' : ''
              }`}
            >
              <span className="font-mono text-xs font-semibold text-[#a78bfa] tabular-nums">
                {item.num}.
              </span>
              <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#f4f3fb]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a9a7be]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
