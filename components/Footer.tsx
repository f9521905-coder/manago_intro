import Parallax from "./Parallax";

const columns = [
  {
    title: "索引",
    items: [
      { label: "果物誌", href: "#fruits" },
      { label: "產季表", href: "#calendar" },
      { label: "風土", href: "#terroir" },
    ],
  },
  {
    title: "社群",
    items: [
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
      { label: "LINE 官方帳號", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="grain relative overflow-hidden bg-forest text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-fern/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-10 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-[1.6fr_1fr_1fr_1.2fr] md:gap-14">
          <div className="col-span-2 md:col-span-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage">Contact</p>
            <h2 className="mt-5 font-serif text-3xl leading-snug sm:text-4xl">
              想更認識
              <br />
              台灣的水果嗎？
            </h2>
            <a
              href="mailto:hello@example.com"
              className="mt-8 inline-flex items-center gap-3 border-b border-lime/60 pb-1 text-lime transition hover:gap-5"
            >
              hello@example.com <span aria-hidden>→</span>
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage">{col.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-cream/80">
                {col.items.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} className="transition hover:text-lime">
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage">據點</h3>
            <address className="mt-5 space-y-3 text-sm not-italic leading-6 text-cream/80">
              <p>台南市・台灣</p>
              <p>(06) 000-0000</p>
              <p>週一至週五 09:00–18:00</p>
            </address>
          </div>
        </div>

        {/* 浮水印隨捲動橫向滑入 */}
        <Parallax
          as="p"
          axis="x"
          speed={0.25}
          aria-hidden
          className="mt-14 select-none whitespace-nowrap font-serif text-[22vw] font-black leading-[0.8] tracking-tight text-white/[0.04] sm:mt-20 lg:text-[16rem]"
        >
          寶島果園
        </Parallax>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>© 2026 寶島果園 Formosa Fruit Atlas</p>
          <a href="#" className="transition hover:text-lime">
            回到頂端 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
