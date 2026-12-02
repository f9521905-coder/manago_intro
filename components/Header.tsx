import { glassDark, Sheen } from "./glass";

const links = [
  { no: "01", href: "#fruits", label: "果物誌" },
  { no: "02", href: "#calendar", label: "產季表" },
  { no: "03", href: "#terroir", label: "風土" },
  { no: "04", href: "#contact", label: "聯絡" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        className={`${glassDark} mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-forest/85 px-5 py-3 text-cream sm:px-7`}
      >
        <Sheen />

        <a href="#" className="relative flex items-baseline gap-3">
          <span className="font-serif text-xl font-black tracking-[0.08em]">寶島果園</span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-sage lg:inline">
            Formosa Fruit Atlas
          </span>
        </a>

        <ul className="relative hidden items-center gap-6 text-sm md:flex lg:gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group flex items-baseline gap-1.5">
                <span className="font-mono text-[10px] text-sage/70">{l.no}</span>
                <span className="relative text-cream/85 transition group-hover:text-cream">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-lime transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#calendar"
          className="relative hidden rounded-full border border-lime/60 px-5 py-2 text-xs font-medium tracking-wider text-lime transition hover:bg-lime hover:text-forest lg:inline-block"
        >
          當季查詢 →
        </a>

        {/* 手機選單 */}
        <details className="group relative md:hidden">
          <summary
            aria-label="開啟選單"
            className="flex h-9 w-9 cursor-pointer list-none flex-col items-center justify-center gap-1.5 [&::-webkit-details-marker]:hidden"
          >
            <span className="h-px w-5 bg-cream transition group-open:translate-y-[3.5px] group-open:rotate-45" />
            <span className="h-px w-5 bg-cream transition group-open:-translate-y-[3.5px] group-open:-rotate-45" />
          </summary>
          <ul className="absolute right-0 top-12 w-52 rounded-2xl border border-white/15 bg-forest/90 p-2 shadow-2xl backdrop-blur-2xl">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex items-baseline gap-3 rounded-xl px-4 py-3 text-cream/90 hover:bg-white/5"
                >
                  <span className="font-mono text-[10px] text-sage/70">{l.no}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </header>
  );
}
