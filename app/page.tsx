import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { glassDark, glassLight, Sheen } from "@/components/glass";
import Image, { type StaticImageData } from "next/image";
import Parallax from "@/components/Parallax";
import mangoTree from "@/public/images/mango-1.jpg";
import mangoHand from "@/public/images/mango-2.jpg";
import mangoBranch from "@/public/images/mango-3.jpg";
import mangoCut from "@/public/images/mango-4.jpg";

type Photo = { src: StaticImageData; alt: string; caption: string; author: string; url: string };

const mangoPhotos: Record<"tree" | "hand" | "branch" | "cut", Photo> = {
  cut: {
    src: mangoCut,
    alt: "切成花刀格子狀的芒果，盛在藍邊瓷盤上",
    caption: "切成花刀，是台灣人最熟悉的吃法",
    author: "Desirae Hayes-Vitor",
    url: "https://unsplash.com/photos/vxtBBfMTMZ0",
  },
  tree: {
    src: mangoTree,
    alt: "掛在枝頭、帶著水珠的芒果",
    caption: "雨後枝頭，果實慢慢轉黃",
    author: "Allec Gomes",
    url: "https://unsplash.com/photos/7CMH2a9Vumo",
  },
  hand: {
    src: mangoHand,
    alt: "手掌捧著一顆紅黃漸層的芒果",
    caption: "熟成時的紅與黃",
    author: "Estela Estevez",
    url: "https://unsplash.com/photos/9FwJW1uZs58",
  },
  branch: {
    src: mangoBranch,
    alt: "三顆紫紅色的芒果掛在果樹上",
    caption: "結實纍纍的盛夏果園",
    author: "John Cameron",
    url: "https://unsplash.com/photos/GcQkA66f6XI",
  },
};

function PhotoFigure({
  photo,
  no,
  aspect,
  sizes,
  drift = 0,
  className = "",
}: {
  photo: Photo;
  no: string;
  aspect: string;
  sizes: string;
  /** 整張圖卡的位移速度（平板以上才啟用） */
  drift?: number;
  className?: string;
}) {
  return (
    <Parallax as="figure" speed={drift} from={768} className={className}>
      <div className={`group relative overflow-hidden rounded-2xl bg-mist sm:rounded-[28px] ${aspect}`}>
        {/* 照片比外框高，捲動時在框內慢慢滑動 */}
        <Parallax speed={-0.06} className="absolute inset-x-0 -inset-y-[18%]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            placeholder="blur"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Parallax>
        <span className={`${glassDark} absolute left-3 top-3 rounded-full bg-forest/60 px-3 py-1 sm:left-4 sm:top-4 font-mono text-[11px] text-cream`}>
          <Sheen />
          <span className="relative">{no}</span>
        </span>
      </div>
      <figcaption className="mt-3 flex flex-col gap-1 border-t border-forest/15 pt-3 sm:mt-4 xl:flex-row xl:items-baseline xl:justify-between xl:gap-4">
        <span className="text-[13px] leading-6 text-forest/80 sm:text-sm">{photo.caption}</span>
        <a
          href={photo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-fern transition hover:text-moss"
        >
          Photo · {photo.author}
        </a>
      </figcaption>
    </Parallax>
  );
}

type Fruit = {
  char: string;
  name: string;
  en: string;
  origin: string;
  months: number[];
  desc: string;
};

const ALL_YEAR = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const fruits: Fruit[] = [
  {
    char: "芒",
    name: "愛文芒果",
    en: "Irwin Mango",
    origin: "台南・玉井",
    months: [5, 6, 7, 8],
    desc: "果肉細緻、香氣濃郁，熟透時帶著蜜一般的甜。是夏天最具代表性的滋味。",
  },
  {
    char: "鳳",
    name: "金鑽鳳梨",
    en: "Pineapple",
    origin: "屏東・嘉義",
    months: [3, 4, 5, 6, 7],
    desc: "纖維細、甜度高而不咬舌。台語諧音「旺來」，也是鳳梨酥的主角。",
  },
  {
    char: "荔",
    name: "玉荷包荔枝",
    en: "Lychee",
    origin: "高雄・大樹",
    months: [5, 6],
    desc: "果核小、果肉厚，一年只有短短幾週，是初夏限定的珍貴風味。",
  },
  {
    char: "釋",
    name: "鳳梨釋迦",
    en: "Atemoya",
    origin: "台東",
    months: [12, 1, 2, 3],
    desc: "口感綿密如冰淇淋，帶有淡淡鳳梨香。台東的日照造就它獨有的甜。",
  },
  {
    char: "蓮",
    name: "黑珍珠蓮霧",
    en: "Wax Apple",
    origin: "屏東・林邊",
    months: [12, 1, 2, 3, 4],
    desc: "外皮深紅發亮，咬下清脆多汁。冬季盛產，是年節送禮的常客。",
  },
  {
    char: "芭",
    name: "珍珠芭樂",
    en: "Guava",
    origin: "高雄・燕巢",
    months: ALL_YEAR,
    desc: "脆口清爽、維生素 C 豐富。沾一點酸梅粉，是很多人從小吃到大的味道。",
  },
  {
    char: "蕉",
    name: "北蕉",
    en: "Banana",
    origin: "屏東・旗山",
    months: ALL_YEAR,
    desc: "香氣濃、口感 Q 彈。曾以「香蕉王國」之名外銷日本，至今仍是日常良伴。",
  },
  {
    char: "柚",
    name: "麻豆文旦",
    en: "Pomelo",
    origin: "台南・麻豆",
    months: [8, 9],
    desc: "清甜微酸、果肉細嫩，是中秋團圓時不可少的應景水果。",
  },
];

const winter = [
  { char: "釋", name: "鳳梨釋迦", origin: "台東" },
  { char: "蓮", name: "黑珍珠蓮霧", origin: "屏東" },
  { char: "莓", name: "大湖草莓", origin: "苗栗" },
  { char: "柑", name: "椪柑", origin: "嘉義" },
];

const terroir = [
  { no: "01", title: "北回歸線", body: "北緯 23.5 度穿過島嶼中部，北邊亞熱帶、南邊熱帶，同一座島上有兩種氣候。" },
  { no: "02", title: "高山溫差", body: "山地占全島大半，日夜溫差讓果實慢慢累積糖分，風味更加飽滿。" },
  { no: "03", title: "雨水與日照", body: "季風帶來充沛雨量，南部長時間的日照，則讓熱帶水果熟得透徹。" },
  { no: "04", title: "品種改良", body: "數十年來農業研究單位與果農持續育種，讓台灣水果以「甜」聞名。" },
];

const MONTHS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

function SectionLabel({ no, en, zh, dark = false }: { no: string; en: string; zh: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] ${dark ? "text-sage" : "text-fern"}`}>
      <span>{no}</span>
      <span className={`h-px w-12 ${dark ? "bg-sage/40" : "bg-fern/40"}`} />
      <span>{en}</span>
      <span className="sr-only">{zh}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative">
      <Header />

      {/* ── Hero ───────────────────────────── */}
      <div className="grain relative -mb-px overflow-hidden bg-forest text-cream">
        {/* 背景光暈：三層不同速度，製造景深 */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Parallax anchor="top" speed={0.45} className="absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-moss/70 blur-[140px]" />
          <Parallax anchor="top" speed={0.25} className="absolute right-[-10rem] top-[-6rem] h-[30rem] w-[30rem] rounded-full bg-fern/40 blur-[120px]" />
          <Parallax anchor="top" speed={-0.15} className="absolute bottom-[-12rem] left-1/2 h-[24rem] w-[40rem] -translate-x-1/2 rounded-full bg-lime/10 blur-[120px]" />
          <Parallax
            anchor="top"
            speed={0.3}
            className="absolute -right-6 top-24 select-none font-serif text-[16rem] font-black leading-none text-white/[0.03] sm:text-[22rem] lg:right-10 lg:top-16 lg:text-[30rem]"
          >
            島
          </Parallax>
        </div>

        <section className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-32 sm:px-10 sm:pt-40 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-10 lg:gap-16 lg:pb-32 lg:pt-48">
          <Parallax anchor="top" speed={0.22} fade={0.85}>
            <SectionLabel no="Vol. 01" en="Taiwan Fruit Atlas" zh="台灣水果誌" dark />
            <h1 className="mt-8 font-serif text-[2.5rem] font-semibold leading-[1.15] tracking-tight sm:mt-10 sm:text-6xl md:text-5xl lg:text-7xl xl:text-[5.5rem]">
              台灣的甜，
              <br />
              <span className="text-sage">從土地</span>長出來。
            </h1>
            <p className="mt-8 max-w-md text-[15px] leading-8 text-cream/70 sm:mt-10">
              橫跨熱帶與亞熱帶的台灣，一年十二個月都有當令的水果。
              這裡收錄八種代表果物，記下它們的產地、季節與味道。
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6 sm:mt-12 sm:gap-8">
              <a
                href="#fruits"
                className="group inline-flex items-center gap-4 rounded-full bg-lime py-3 pl-7 pr-3 text-sm font-medium text-forest transition hover:bg-cream"
              >
                閱讀果物誌
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-lime transition group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a href="#terroir" className="border-b border-cream/30 pb-1 text-sm text-cream/80 transition hover:border-lime hover:text-lime">
                為什麼這麼甜？
              </a>
            </div>
          </Parallax>

          {/* 冬季當令：玻璃面板，比文字移動得慢，像浮在前景 */}
          <Parallax as="aside" anchor="top" speed={0.08} from={768} className={`${glassDark} rounded-[28px] p-6 sm:p-8 md:p-6 lg:p-8`}>
            <Sheen />
            <div className="relative">
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage">In Season</p>
                <p className="font-mono text-[11px] text-cream/50">12 — 02</p>
              </div>
              <h2 className="mt-3 font-serif text-3xl">冬季當令</h2>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10 sm:mt-8">
                {winter.map((f) => (
                  <li key={f.name} className="flex items-center gap-4 py-3 sm:gap-5 sm:py-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] font-serif text-xl text-lime sm:h-12 sm:w-12">
                      {f.char}
                    </span>
                    <span className="flex-1 text-[15px]">{f.name}</span>
                    <span className="text-xs text-cream/50">{f.origin}</span>
                  </li>
                ))}
              </ul>
              <a href="#calendar" className="mt-6 inline-flex items-center gap-2 text-xs tracking-wider text-sage transition hover:text-lime">
                查看全年產季表 →
              </a>
            </div>
          </Parallax>
        </section>

        {/* 數據列 */}
        <div className="relative mx-auto max-w-7xl px-6 pb-14 sm:px-10">
          <dl className="grid grid-cols-3 border-t border-white/10 pt-6 sm:pt-8">
            {[
              { k: "23.5°N", v: "北回歸線穿越" },
              { k: "12", v: "個月皆有產季" },
              { k: "08", v: "種代表果物" },
            ].map((s) => (
              <div key={s.v} className="pr-3 sm:pr-4">
                <dt className="font-serif text-2xl text-cream sm:text-4xl lg:text-5xl">{s.k}</dt>
                <dd className="mt-2 text-xs text-cream/55 sm:text-sm">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <main>
        {/* ── 01 果物誌 ───────────────────────── */}
        <section id="fruits" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-20 sm:px-10 sm:py-28">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <Parallax
              speed={0.35}
              className="absolute -right-10 top-40 select-none font-serif text-[14rem] font-black leading-none text-moss/[0.05] sm:text-[20rem] lg:right-0 lg:text-[26rem]"
            >
              果
            </Parallax>
          </div>
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <SectionLabel no="01" en="Index of Fruits" zh="果物誌" />
              <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-6xl">果物誌</h2>
            </div>
            <p className="max-w-lg text-[15px] leading-8 text-forest/70 lg:justify-self-end">
              從玉井的芒果到台東的釋迦，每一種水果都和它生長的土地有關。
              以下收錄八種代表果物，附上產地與風味筆記。
            </p>
          </div>

          {/* 手機：字卡＋名稱，下方說明 ／ 平板：字卡跨兩列，說明在第二列 ／ 電腦：單列五欄 */}
          <ol className="relative mt-12 border-t border-forest/15 sm:mt-16">
            {fruits.map((f, i) => (
              <li
                key={f.name}
                className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 border-b border-forest/15 py-7 transition-colors hover:bg-mist/50 sm:grid-cols-[5.5rem_1fr_auto] sm:gap-x-6 sm:px-3 sm:py-8 lg:grid-cols-[3rem_5.5rem_1fr_1.4fr_auto] lg:gap-x-8 lg:px-4"
              >
                <span className="hidden font-mono text-xs text-fern lg:col-start-1 lg:row-start-1 lg:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`${glassLight} flex h-16 w-16 items-center justify-center self-start rounded-2xl font-serif text-3xl text-moss transition duration-500 group-hover:-rotate-3 group-hover:bg-forest group-hover:text-lime sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:h-[5.5rem] sm:w-[5.5rem] sm:text-4xl lg:col-start-2 lg:row-span-1 lg:self-center`}
                >
                  <Sheen />
                  <span className="relative">{f.char}</span>
                </span>
                <div className="sm:col-start-2 sm:row-start-1 lg:col-start-3">
                  <h3 className="font-serif text-xl font-semibold sm:text-2xl">{f.name}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-fern">{f.en}</p>
                </div>
                <p className="col-span-2 text-sm leading-7 text-forest/70 sm:col-span-2 sm:col-start-2 sm:row-start-2 lg:col-span-1 lg:col-start-4 lg:row-start-1">
                  {f.desc}
                </p>
                <dl className="col-span-2 flex gap-6 text-xs sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:block sm:space-y-2 sm:text-right lg:col-start-5">
                  <div>
                    <dt className="sr-only">產地</dt>
                    <dd className="text-forest/80">{f.origin}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">產季</dt>
                    <dd className="font-mono text-fern">
                      {f.months.length === 12 ? "全年" : `${f.months[0]}–${f.months[f.months.length - 1]} 月`}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 特輯：芒果 ──────────────────────── */}
        {/* 手機 2 欄 ／ 平板 6 欄 ／ 電腦 12 欄 */}
        <section id="mango" className="relative mx-auto max-w-7xl scroll-mt-24 px-6 pb-20 sm:px-10 sm:pb-28">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <Parallax
              speed={0.3}
              className="absolute -left-8 top-0 select-none font-serif text-[14rem] font-black leading-none text-fern/[0.05] sm:text-[20rem] lg:-left-16 lg:text-[28rem]"
            >
              芒
            </Parallax>
          </div>
          <div className="relative grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14 md:grid-cols-6 lg:grid-cols-12">
            <div className="col-span-2 flex flex-col justify-between md:col-span-6 lg:col-span-5">
              <div>
                <SectionLabel no="Feature" en="Summer Mango" zh="芒果特輯" />
                <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-6xl">
                  一顆芒果的
                  <br />
                  <span className="text-fern">夏天</span>
                </h2>
                <p className="mt-8 max-w-md text-[15px] leading-8 text-forest/70">
                  五月梅雨過後，南台灣的芒果園開始轉色。從枝頭的青綠，到成熟時的紅與黃，
                  再被切成花刀端上桌——芒果幾乎就是台灣夏天的代名詞。
                </p>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-2 border-t border-forest/15 pt-6 lg:max-w-none">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fern">Season</dt>
                  <dd className="mt-1 font-serif text-2xl">5 — 8 月</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-fern">Origin</dt>
                  <dd className="mt-1 font-serif text-2xl">台南・玉井</dd>
                </div>
              </dl>
            </div>

            <PhotoFigure
              photo={mangoPhotos.cut}
              no="01"
              aspect="aspect-[3/2]"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="col-span-2 md:col-span-6 lg:col-span-7"
            />

            <PhotoFigure
              photo={mangoPhotos.tree}
              no="02"
              aspect="aspect-[2/3]"
              sizes="(min-width: 768px) 33vw, 50vw"
              drift={0.04}
              className="md:col-span-2 lg:col-span-4"
            />
            <PhotoFigure
              photo={mangoPhotos.hand}
              no="03"
              aspect="aspect-[2/3] md:aspect-[3/4]"
              sizes="(min-width: 768px) 33vw, 50vw"
              drift={-0.1}
              className="md:col-span-2 md:mt-12 lg:col-span-4 lg:mt-24"
            />
            <PhotoFigure
              photo={mangoPhotos.branch}
              no="04"
              aspect="aspect-[4/3] md:aspect-[3/4]"
              sizes="(min-width: 768px) 33vw, 100vw"
              drift={0.06}
              className="col-span-2 md:col-span-2 lg:col-span-4"
            />
          </div>
        </section>

        {/* ── 02 產季表 ───────────────────────── */}
        <section id="calendar" className="relative scroll-mt-24 overflow-hidden bg-mist py-20 sm:py-28">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <Parallax speed={0.3} className="absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-sage/70 blur-[120px]" />
            <Parallax speed={-0.2} className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-lime/40 blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
            <SectionLabel no="02" en="Harvest Calendar" zh="產季表" />
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-serif text-4xl font-semibold sm:text-6xl">產季表</h2>
              <p className="flex items-center gap-3 text-xs text-forest/60">
                <span className="inline-block h-3 w-8 rounded-full bg-moss" />
                盛產月份
              </p>
            </div>

            {/* 手機上縮小欄寬、月份只顯示數字，整張表不用左右滑動 */}
            <div className={`${glassLight} mt-10 overflow-x-auto rounded-2xl px-3 py-5 sm:mt-12 sm:rounded-[28px] sm:p-8 lg:p-10`}>
              <Sheen />
              <table className="relative w-full table-fixed border-separate border-spacing-y-1.5 text-sm sm:border-spacing-y-2">
                <colgroup>
                  <col className="w-[5.5rem] sm:w-32 lg:w-40" />
                </colgroup>
                <thead>
                  <tr className="font-mono text-[10px] text-fern sm:text-[11px]">
                    <th className="pb-3 text-left font-normal uppercase tracking-[0.2em] sm:pb-4">Fruit</th>
                    {MONTHS.map((m) => (
                      <th key={m} className="pb-3 font-normal sm:pb-4">
                        {m}
                        <span className="hidden md:inline">月</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fruits.map((f) => (
                    <tr key={f.name}>
                      <th scope="row" className="pr-2 text-left font-serif text-[13px] font-semibold leading-tight sm:pr-4 sm:text-base">
                        {f.name}
                      </th>
                      {MONTHS.map((_, idx) => {
                        const m = idx + 1;
                        const on = f.months.includes(m);
                        const prev = f.months.includes(m === 1 ? 12 : m - 1);
                        const next = f.months.includes(m === 12 ? 1 : m + 1);
                        return (
                          <td key={m} className="h-8 p-0 sm:h-9">
                            <span
                              className={`block h-2.5 sm:h-3 ${
                                on
                                  ? `bg-moss ${prev && m !== 1 ? "" : "ml-0.5 rounded-l-full sm:ml-1"} ${next && m !== 12 ? "" : "mr-0.5 rounded-r-full sm:mr-1"}`
                                  : "mx-auto w-1 rounded-full bg-forest/10"
                              }`}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-forest/50">＊產季依品種、地區與當年氣候略有不同，僅供參考。</p>
          </div>
        </section>

        {/* ── 03 風土 ─────────────────────────── */}
        <section id="terroir" className="grain relative scroll-mt-24 overflow-hidden bg-pine py-20 text-cream sm:py-28">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <Parallax speed={0.35} className="absolute left-1/4 top-0 h-[30rem] w-[30rem] rounded-full bg-fern/30 blur-[140px]" />
            <Parallax
              speed={0.2}
              className="absolute -bottom-10 -right-6 select-none font-serif text-[14rem] font-black leading-none text-white/[0.02] sm:text-[20rem] lg:text-[28rem]"
            >
              甜
            </Parallax>
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionLabel no="03" en="Terroir" zh="風土" dark />
              <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-6xl">
                為什麼
                <br />
                台灣水果
                <br />
                <span className="text-lime">這麼甜？</span>
              </h2>
              <p className="mt-8 max-w-sm text-[15px] leading-8 text-cream/65">
                答案藏在緯度、地形與一代代果農的手裡。
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 sm:pb-12">
              {terroir.map((t, i) => (
                <Parallax
                  as="article"
                  key={t.no}
                  speed={i % 2 === 1 ? -0.07 : 0.03}
                  from={640}
                  className={`${glassDark} rounded-2xl p-6 sm:rounded-3xl sm:p-8 ${i % 2 === 1 ? "sm:translate-y-12" : ""}`}
                >
                  <Sheen />
                  <div className="relative">
                    <p className="font-mono text-xs text-lime">{t.no}</p>
                    <h3 className="mt-6 font-serif text-xl sm:mt-10 sm:text-2xl">{t.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-cream/65">{t.body}</p>
                  </div>
                </Parallax>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
