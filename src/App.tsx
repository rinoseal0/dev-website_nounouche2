import { useEffect, useMemo, useRef, useState } from "react";
import { articles, categories, heroStory, sideStories, tickerItems, type Article } from "./data";

/* ------------------------------- Theme Toggle ------------------------------ */
function useDarkMode() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("nn-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("nn-theme", dark ? "dark" : "light");
  }, [dark]);

  return { dark, setDark };
}

/* --------------------------------- Header --------------------------------- */
function Header({ dark, setDark, onSearch }: { dark: boolean; setDark: (v: boolean) => void; onSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl bg-[color:var(--color-paper)]/80 dark:bg-black/70 border-b border-black/10 dark:border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
          {/* Left: Menu + Date */}
          <div className="flex items-center gap-3 md:gap-6">
            <button
              onClick={() => setDrawer(true)}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium hover:opacity-60 transition"
              aria-label="Open menu"
            >
              <span className="flex flex-col gap-[3px]">
                <span className="w-5 h-px bg-current"></span>
                <span className="w-5 h-px bg-current"></span>
                <span className="w-3 h-px bg-current"></span>
              </span>
              <span className="hidden md:inline">Menu</span>
            </button>
            <span className="hidden md:inline text-[11px] uppercase tracking-[0.2em] opacity-60 font-display">
              Issue 04 · April 2026
            </span>
          </div>

          {/* Center: Logo */}
          <a href="#top" className="font-serif text-2xl md:text-4xl font-black tracking-tight italic">
            Nounouche<span className="text-amber-600">.</span>
          </a>

          {/* Right: actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={onSearch}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition"
              aria-label="Search"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
            </button>
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition"
              aria-label="Toggle theme"
            >
              {dark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <a
              href="#newsletter"
              className="hidden md:inline-flex items-center px-4 py-2 text-xs uppercase tracking-[0.2em] font-semibold bg-black text-white dark:bg-white dark:text-black rounded-full hover:scale-[1.03] transition"
            >
              Subscribe
            </a>
          </div>
        </div>

        {/* Sub-nav: categories */}
        <nav className="hidden md:block border-t border-black/10 dark:border-white/10">
          <div className="max-w-[1400px] mx-auto px-8">
            <ul className="flex items-center justify-center gap-8 h-11 text-[11px] uppercase tracking-[0.22em] font-medium overflow-x-auto">
              {categories.map((c) => (
                <li key={c}>
                  <a href={`#cat-${c}`} className="link-underline opacity-80 hover:opacity-100 whitespace-nowrap">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-50 transition ${drawer ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!drawer}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity ${drawer ? "opacity-100" : "opacity-0"}`}
          onClick={() => setDrawer(false)}
        />
        <aside
          className={`absolute top-0 left-0 h-full w-[88vw] max-w-md bg-[color:var(--color-paper)] dark:bg-neutral-950 shadow-2xl p-8 transition-transform duration-500 ${
            drawer ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="font-serif text-2xl italic font-black">Nounouche.</span>
            <button onClick={() => setDrawer(false)} aria-label="Close" className="text-2xl">×</button>
          </div>
          <ul className="space-y-1">
            {categories.map((c, i) => (
              <li key={c}>
                <a
                  href={`#cat-${c}`}
                  onClick={() => setDrawer(false)}
                  className="group flex items-baseline justify-between py-3 border-b border-black/10 dark:border-white/10"
                >
                  <span className="font-serif text-3xl md:text-4xl font-black tracking-tight group-hover:italic group-hover:text-amber-600 transition">
                    {c}
                  </span>
                  <span className="font-display text-xs opacity-50">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-xs uppercase tracking-[0.2em] opacity-60 font-display">
            Follow — IG · TikTok · X · YouTube
          </div>
        </aside>
      </div>
    </>
  );
}

/* --------------------------------- Ticker --------------------------------- */
function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="bg-black text-amber-300 dark:bg-amber-300 dark:text-black border-y border-black/10 dark:border-amber-200 overflow-hidden">
      <div className="flex whitespace-nowrap py-2.5 ticker-track">
        {items.map((t, i) => (
          <span key={i} className="font-display text-[11px] uppercase tracking-[0.25em] mx-8 flex items-center gap-8">
            {t}
            <span className="opacity-40">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------- Hero --------------------------------- */
function Hero() {
  return (
    <section id="top" className="relative">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-10 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Cover */}
          <article className="lg:col-span-8 group relative overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-900 noise">
            <div className="aspect-[4/5] md:aspect-[16/11] overflow-hidden">
              <img
                src={heroStory.image}
                alt={heroStory.title}
                loading="eager"
                className="w-full h-full object-cover zoom-img"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2">
              <span className="bg-amber-400 text-black text-[10px] tracking-[0.25em] uppercase font-bold px-3 py-1.5 rounded-full">
                {heroStory.tag}
              </span>
              <span className="bg-white/10 backdrop-blur-md text-white text-[10px] tracking-[0.25em] uppercase font-medium px-3 py-1.5 rounded-full border border-white/20">
                {heroStory.category}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-10 text-white">
              <h1 className="editorial-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl max-w-3xl">
                {heroStory.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm md:text-base opacity-90 leading-relaxed">
                {heroStory.excerpt}
              </p>
              <div className="mt-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] font-display opacity-80">
                <span>{heroStory.author}</span>
                <span>·</span>
                <span>{heroStory.date}</span>
                <span>·</span>
                <span>{heroStory.readTime} read</span>
              </div>
            </div>
          </article>

          {/* Side stack */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] font-display opacity-70">
              <span className="h-px flex-1 bg-current"></span>
              <span>Editor's Picks</span>
              <span className="h-px flex-1 bg-current"></span>
            </div>
            {sideStories.map((s) => (
              <a
                key={s.id}
                href="#"
                className="group flex gap-4 items-start hover:opacity-90 transition"
              >
                <div className="relative w-28 h-28 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-xl bg-neutral-200 dark:bg-neutral-900">
                  <img src={s.image} loading="lazy" alt={s.title} className="w-full h-full object-cover zoom-img" />
                  {s.tag && (
                    <span className="absolute top-2 left-2 bg-black/80 text-amber-300 text-[9px] tracking-[0.2em] px-1.5 py-0.5 rounded">
                      {s.tag}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.25em] font-display text-amber-700 dark:text-amber-400">
                    {s.category}
                  </span>
                  <h3 className="font-serif font-bold text-base md:text-lg leading-tight mt-1.5 group-hover:italic">
                    {s.title}
                  </h3>
                  <p className="text-xs opacity-60 mt-2">{s.date} · {s.readTime}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Visual category nav -------------------------- */
function CategoryStrip() {
  const items = [
    { name: "Fashion", img: "/images/feature-streetwear.jpg" },
    { name: "Music", img: "/images/feature-music.jpg" },
    { name: "Sport", img: "/images/feature-sports.jpg" },
    { name: "Lifestyle", img: "/images/feature-lifestyle.jpg" },
    { name: "Beauty", img: "/images/feature-beauty.jpg" },
    { name: "Inside Africa", img: "/images/feature-interior.jpg" },
    { name: "Culture", img: "/images/feature-food.jpg" },
  ];
  return (
    <section className="border-y border-black/10 dark:border-white/10 bg-[color:var(--color-cream)] dark:bg-neutral-900">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-serif text-2xl md:text-3xl italic font-black">Explore the Issue</h2>
          <span className="text-[11px] uppercase tracking-[0.25em] font-display opacity-60 hidden md:inline">
            Swipe →
          </span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory">
          {items.map((it) => (
            <a
              key={it.name}
              href={`#cat-${it.name}`}
              className="group relative shrink-0 w-44 sm:w-56 aspect-[3/4] rounded-2xl overflow-hidden snap-start bg-neutral-300 dark:bg-neutral-800"
            >
              <img src={it.img} loading="lazy" alt={it.name} className="w-full h-full object-cover zoom-img" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="font-serif text-xl md:text-2xl font-black text-white italic">{it.name}</span>
                <div className="text-[10px] uppercase tracking-[0.25em] text-white/70 mt-1">
                  Discover →
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Article tile types -------------------------- */
function PhotoCard({ a, large = false }: { a: Article; large?: boolean }) {
  return (
    <a href="#" className="group block">
      <div className={`relative overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-900 ${large ? "aspect-[4/5]" : "aspect-[4/5]"}`}>
        {a.image ? (
          <img src={a.image} loading="lazy" alt={a.title} className="w-full h-full object-cover zoom-img" />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${a.accent} flex items-end p-6`}>
            <span className="font-serif text-3xl text-white italic font-black">{a.category}</span>
          </div>
        )}
        {a.tag && (
          <span className="absolute top-3 left-3 bg-black/80 backdrop-blur text-amber-300 text-[10px] tracking-[0.25em] uppercase font-bold px-2.5 py-1 rounded-full">
            {a.tag}
          </span>
        )}
      </div>
      <div className="pt-4">
        <span className="text-[10px] uppercase tracking-[0.25em] font-display text-amber-700 dark:text-amber-400">
          {a.category}
        </span>
        <h3 className={`font-serif font-bold leading-tight mt-2 group-hover:italic ${large ? "text-2xl md:text-3xl" : "text-lg md:text-xl"}`}>
          {a.title}
        </h3>
        <p className="text-sm opacity-65 mt-2 line-clamp-2">{a.excerpt}</p>
        <div className="text-[11px] uppercase tracking-[0.2em] font-display opacity-50 mt-3">
          {a.author} · {a.readTime}
        </div>
      </div>
    </a>
  );
}

function TypoCard({ a }: { a: Article }) {
  return (
    <a href="#" className={`group relative block overflow-hidden rounded-2xl aspect-[4/5] bg-gradient-to-br ${a.accent} noise`}>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
      <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
        <div className="flex items-start justify-between">
          <span className="text-[10px] uppercase tracking-[0.25em] font-display bg-white/15 backdrop-blur px-2.5 py-1 rounded-full">
            {a.category}
          </span>
          {a.tag && (
            <span className="bg-amber-400 text-black text-[10px] tracking-[0.25em] uppercase font-bold px-2.5 py-1 rounded-full">
              {a.tag}
            </span>
          )}
        </div>
        <div>
          <h3 className="font-serif font-black text-2xl md:text-3xl leading-[1.05] group-hover:italic">
            {a.title}
          </h3>
          <p className="text-xs opacity-80 mt-3 line-clamp-2">{a.excerpt}</p>
          <div className="text-[10px] uppercase tracking-[0.25em] font-display opacity-70 mt-4 flex items-center gap-2">
            <span>{a.author}</span> · <span>{a.readTime}</span>
          </div>
        </div>
      </div>
    </a>
  );
}

/* ------------------------------- Quote / Pull ----------------------------- */
function PullQuote() {
  return (
    <section className="my-16 md:my-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="font-serif text-7xl md:text-9xl text-amber-600 leading-none">"</span>
        <blockquote className="font-serif italic text-2xl md:text-4xl leading-snug -mt-6 md:-mt-10">
          The new African issue isn't a moment — it's a métier. We don't ask for the seat anymore. We arrive with the table.
        </blockquote>
        <div className="mt-6 text-[11px] uppercase tracking-[0.3em] font-display opacity-70">
          Iman Mkhwanazi · Cover Story
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Newsletter ------------------------------ */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section id="newsletter" className="my-16 md:my-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-900 via-amber-900 to-rose-900 noise text-white p-8 md:p-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] font-display text-amber-300">
                The Weekly Dispatch
              </span>
              <h2 className="editorial-headline text-4xl md:text-6xl mt-3">
                Culture, in your inbox. <em className="text-amber-300">Every Friday.</em>
              </h2>
              <p className="mt-4 opacity-80 max-w-md">
                A hand-picked edit of the stories, sounds and styles defining the new African mainstream. No noise.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
              className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 flex items-center gap-2"
            >
              {done ? (
                <div className="px-5 py-3 text-sm w-full text-center">
                  ✓ You're in. Check your inbox.
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent flex-1 px-4 py-3 outline-none placeholder:text-white/60 text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-amber-300 text-black text-xs uppercase tracking-[0.2em] font-bold px-5 py-3 rounded-full hover:bg-amber-200 transition"
                  >
                    Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Search Overlay ----------------------------- */
function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const all = [heroStory, ...sideStories, ...articles];
  const results = q
    ? all.filter(
        (a) =>
          a.title.toLowerCase().includes(q.toLowerCase()) ||
          a.category.toLowerCase().includes(q.toLowerCase()) ||
          a.excerpt.toLowerCase().includes(q.toLowerCase())
      )
    : [];

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[color:var(--color-paper)] dark:bg-neutral-950 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-8">
          <span className="font-display text-xs uppercase tracking-[0.3em] opacity-70">Search Nounouche</span>
          <button onClick={onClose} className="text-2xl" aria-label="Close">×</button>
        </div>
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by topic, person, place…"
          className="w-full bg-transparent border-b border-black/30 dark:border-white/30 pb-4 font-serif italic text-3xl md:text-5xl outline-none placeholder:opacity-30"
        />
        <div className="mt-8 space-y-4">
          {!q && (
            <div className="text-sm opacity-60">
              <p className="uppercase tracking-[0.2em] text-xs font-display mb-3">Popular</p>
              <div className="flex flex-wrap gap-2">
                {["Doja Cat", "Iman Mkhwanazi", "AFCON", "Streetwear", "Anjunadeep", "Endometriosis"].map((p) => (
                  <button
                    key={p}
                    onClick={() => setQ(p)}
                    className="px-4 py-2 rounded-full border border-black/20 dark:border-white/20 text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
          {results.map((r) => (
            <a key={r.id} href="#" onClick={onClose} className="block py-3 border-b border-black/10 dark:border-white/10 hover:opacity-70">
              <div className="text-[11px] uppercase tracking-[0.25em] font-display text-amber-700 dark:text-amber-400">
                {r.category}
              </div>
              <div className="font-serif text-xl md:text-2xl font-bold mt-1">{r.title}</div>
            </a>
          ))}
          {q && results.length === 0 && <div className="opacity-60 text-sm">No results for "{q}"</div>}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Footer --------------------------------- */
function Footer() {
  return (
    <footer className="bg-black text-stone-300 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-serif text-5xl md:text-7xl italic font-black text-white">
              Nounouche<span className="text-amber-400">.</span>
            </div>
            <p className="mt-4 max-w-sm opacity-70 text-sm">
              An independent magazine documenting the future of African culture — from Lagos to Cape Town,
              Maputo to Marrakech.
            </p>
            <div className="mt-6 flex gap-3">
              {["IG", "TT", "X", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-xs font-display hover:bg-amber-400 hover:text-black hover:border-amber-400 transition"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-4">Sections</h4>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 5).map((c) => (
                <li key={c}><a href={`#cat-${c}`} className="link-underline">{c}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="link-underline">Masthead</a></li>
              <li><a href="#" className="link-underline">Contact</a></li>
              <li><a href="#" className="link-underline">Advertise</a></li>
              <li><a href="#" className="link-underline">Press</a></li>
              <li><a href="#" className="link-underline">Careers</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-amber-400 mb-4">The Dispatch</h4>
            <p className="text-sm opacity-70 mb-3">Get the weekly edit, free.</p>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-2 text-sm border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition"
            >
              Subscribe →
            </a>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs opacity-60">
          <span>© 2026 Nounouche Media. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------- Toast NL ------------------------------- */
function StickyNudge() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 9000);
    return () => clearTimeout(t);
  }, []);
  if (!show || closed) return null;
  return (
    <div className="fixed bottom-4 right-4 z-30 max-w-sm bg-white dark:bg-neutral-900 shadow-2xl rounded-2xl border border-black/10 dark:border-white/10 p-5 fade-up">
      <button onClick={() => setClosed(true)} className="absolute top-2 right-3 text-lg opacity-50" aria-label="Close">×</button>
      <div className="text-[10px] uppercase tracking-[0.25em] font-display text-amber-600">New here?</div>
      <div className="font-serif font-bold text-lg mt-1 leading-snug">
        Get the Friday Dispatch — culture in five minutes.
      </div>
      <a
        href="#newsletter"
        onClick={() => setClosed(true)}
        className="inline-block mt-3 px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-xs uppercase tracking-[0.2em] font-bold rounded-full"
      >
        Subscribe →
      </a>
    </div>
  );
}

/* ----------------------------------- App ---------------------------------- */
export default function App() {
  const { dark, setDark } = useDarkMode();
  const [visible, setVisible] = useState(8);
  const [searchOpen, setSearchOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Infinite scroll
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible((v) => Math.min(v + 4, articles.length));
        }
      },
      { rootMargin: "600px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const shown = useMemo(() => articles.slice(0, visible), [visible]);

  return (
    <div className="min-h-screen">
      <Header dark={dark} setDark={setDark} onSearch={() => setSearchOpen(true)} />
      <Ticker />
      <Hero />
      <CategoryStrip />

      {/* Latest grid */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 mt-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] font-display opacity-60">The Edit</span>
            <h2 className="editorial-headline text-4xl md:text-6xl mt-2">Latest Stories.</h2>
          </div>
          <a href="#" className="hidden md:inline text-xs uppercase tracking-[0.25em] font-display link-underline">
            View Archive →
          </a>
        </div>

        {/* Featured row: one large + 2 small */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-10">
          <div className="md:col-span-2">
            <PhotoCard a={shown[0]} large />
          </div>
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            {shown[1] && <TypoCard a={shown[1]} />}
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {shown.slice(2).map((a, i) => (
            <div key={a.id} className="fade-up" style={{ animationDelay: `${(i % 4) * 60}ms` }}>
              {a.image ? <PhotoCard a={a} /> : <TypoCard a={a} />}
            </div>
          ))}
        </div>

        {/* Load more / sentinel */}
        <div ref={sentinelRef} className="flex justify-center mt-12">
          {visible < articles.length ? (
            <button
              onClick={() => setVisible((v) => Math.min(v + 4, articles.length))}
              className="px-8 py-4 border border-current rounded-full text-xs uppercase tracking-[0.3em] font-display font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
            >
              Load More Stories
            </button>
          ) : (
            <span className="text-xs uppercase tracking-[0.3em] font-display opacity-50">— End of feed —</span>
          )}
        </div>
      </section>

      <PullQuote />
      <Newsletter />
      <Footer />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <StickyNudge />
    </div>
  );
}
