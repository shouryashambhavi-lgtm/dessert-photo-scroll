import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  Leaf,
  Palette,
  Sparkles,
  ShoppingBag,
} from "lucide-react";
import { desserts, cakes, categories, customCakes, type Category } from "@/data/menu";
import { getLocalTodayIso, validateEnquiry, type FormErrors } from "@/lib/enquiry";
import { Eyebrow, Ornament, DietMark } from "./ui";

/* ── Scroll-reveal hook ─────────────────────────────────────────── */
function useReveal(rootMargin = "0px 0px -60px 0px") {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.disconnect();
        }
      },
      { rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);
  return ref;
}

/* ── Animated counter hook ──────────────────────────────────────── */
function useCounter(target: number, duration = 1600) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setVal(Math.round(p * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return { ref, val };
}

const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-medium text-plum transition hover:bg-champagne focus-visible:outline-2 focus-visible:outline-champagne";
const btnOutline =
  "inline-flex items-center justify-center rounded-full border border-champagne/70 px-7 py-3 text-sm font-medium text-ivory transition hover:bg-ivory/10";

/* ── Feature card data ──────────────────────────────────────────── */
const features = [
  {
    icon: Leaf,
    title: "Eggless Options",
    text: "Rich, indulgent treats for everyone — no eggs required.",
    back: "Every eggless item is crafted to taste just as decadent as the original.",
  },
  {
    icon: Palette,
    title: "Custom Designs",
    text: "Celebrate your story with a cake made just for you.",
    back: "Share your vision and we'll bring it to life with handcrafted artistry.",
  },
  {
    icon: Sparkles,
    title: "Fresh Daily",
    text: "Baked fresh every morning — never frozen, always delightful.",
    back: "We prep in small batches so every bite is at peak flavour.",
  },
  {
    icon: ShoppingBag,
    title: "Pick Up & Dine In",
    text: "Walk in, pick up or sit back — we've got you covered.",
    back: "Open 11 AM – 10 PM daily. E-5/33, Arera Colony, Bhopal.",
  },
];

/* ── Static testimonials ────────────────────────────────────────── */
const testimonials = [
  {
    name: "Priya S.",
    rating: 5,
    text: "The Blueberry Cheesecake was out of this world. Perfectly balanced — not too sweet, incredibly creamy. Already planning my next visit!",
  },
  {
    name: "Rahul M.",
    rating: 5,
    text: "Ordered a custom birthday cake and it was exactly what I imagined. The team was so accommodating with the design. Everyone loved it.",
  },
  {
    name: "Anjali T.",
    rating: 5,
    text: "Baker's Castle is my go-to for desserts in Bhopal. The cinnamon rolls are heavenly and the eggless options are genuinely delicious.",
  },
];

/* ---------------- HOME ---------------- */
export function Hero() {
  // Hero image — ornate custom cake (most visually striking)
  const heroImg = customCakes[0] ?? cakes[1]?.image ?? "";
  const featured = [desserts[1], desserts[16], desserts[12], desserts[19]].filter(Boolean);
  const cardData = [
    {
      title: "Desserts",
      text: "Cheesecakes, pastries, pies, cinnamon rolls and more.",
      img: desserts[0]?.image ?? "",
      to: "/desserts" as const,
    },
    {
      title: "Celebration Cakes",
      text: "Ready-to-order cakes for birthdays and gatherings.",
      img: cakes[0]?.image ?? "",
      to: "/cakes" as const,
    },
    {
      title: "Custom Cakes",
      text: "Inspiration for cakes made around your celebration.",
      img: customCakes[1] ?? "",
      to: "/custom-cakes" as const,
    },
  ];

  /* Refs for scroll reveal */
  const revealCategories = useReveal();
  const revealFeatured = useReveal();
  const revealStats = useReveal();
  const revealFeatures = useReveal();
  const revealTestimonials = useReveal();
  const revealCta = useReveal();
  const revealCustom = useReveal();

  /* Stat counters */
  const c1 = useCounter(50);
  const c2 = useCounter(5);
  const c3 = useCounter(1000);

  /* Marquee images — duplicate for seamless loop */
  const marqueeImgs = [
    ...desserts.slice(0, 10).map((d) => d.image),
    ...cakes.slice(0, 6).map((c) => c.image),
    ...customCakes.slice(0, 6),
  ];

  return (
    <section id="home">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-burgundy pt-28 pb-20 text-ivory md:pt-36 md:pb-32">
        {/* Background decorative blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 h-[38rem] w-[38rem] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(184,107,117,0.22) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[28rem] w-[28rem] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(214,173,85,0.1) 0%, transparent 70%)",
          }}
        />
        {/* Floating particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <span
              key={i}
              className="absolute block rounded-full bg-gold/20"
              style={{
                width: `${6 + (i % 4) * 4}px`,
                height: `${6 + (i % 4) * 4}px`,
                left: `${(i * 7 + 5) % 90}%`,
                top: `${(i * 11 + 10) % 85}%`,
                animation: `floatY ${3 + (i % 3)}s ease-in-out ${i * 0.4}s infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2">
          {/* Text side */}
          <div className="animate-fade-in-left">
            <Eyebrow light>Royal treats from Arera Colony, Bhopal</Eyebrow>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl lg:text-7xl">
              Where Every Treat Feels Like a{" "}
              <span className="text-shimmer italic">Celebration</span>
            </h1>
            <p className="mt-6 max-w-lg text-ivory/80 leading-relaxed">
              Discover delightful desserts, indulgent cakes and personalised creations — crafted
              with love for life's sweetest moments in Bhopal.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/desserts" className={`${btnGold} animate-gold-pulse`}>
                Explore Desserts
              </Link>
              <Link to="/custom-cakes" className={btnOutline}>
                Discover Custom Cakes
              </Link>
            </div>
            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-ivory/60">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-gold text-gold" /> Bhopal's favourite dessert shop
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold" /> Open 11 AM – 10 PM daily
              </span>
            </div>
          </div>

          {/* Image side — 3-D float */}
          <div className="relative mx-auto w-full max-w-md animate-fade-in-right">
            {/* Spinning border ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] border border-dashed border-gold/30"
              style={{ animation: "rotateSlow 20s linear infinite" }}
            />
            <div className="absolute -inset-2 rounded-[2rem] border border-gold/50" />
            <div className="relative" style={{ animation: "floatY 5s ease-in-out infinite" }}>
              <img
                src={heroImg}
                alt="Custom Celebration Cake"
                decoding="async"
                fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-[1.8rem] object-cover shadow-2xl ring-2 ring-gold/30"
                style={{ transformStyle: "preserve-3d" }}
              />
            </div>
            <p className="absolute -bottom-5 left-6 rounded-full bg-plum px-5 py-2 font-script text-lg italic text-champagne shadow-lg">
              Custom Celebration Cake ✨
            </p>
          </div>
        </div>

    
      </div>

      {/* ── Stats bar ──────────────────────────────────────────────── */}
      <div ref={revealStats} className="reveal bg-gold py-14">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 px-5 text-center md:grid-cols-4">
          {[
            { counter: c1, suffix: "+", label: "Dessert Varieties" },
            { counter: c2, suffix: "+ Yrs", label: "Sweetening Bhopal" },
            { counter: c3, suffix: "+", label: "Happy Customers" },
            { val: null, label: "Mon–Sun\u00A011AM–10PM" },
          ].map((s, i) => (
            <div key={i}>
              <p className="font-display text-4xl font-bold text-plum">
                {s.val === null ? (
                  <span>Open</span>
                ) : (
                  <>
                    <span ref={s.counter.ref}>{s.counter.val}</span>
                    {s.suffix}
                  </>
                )}
              </p>
              <p className="mt-1 text-sm font-medium text-plum/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Category cards ─────────────────────────────────────────── */}
      <div ref={revealCategories} className="reveal mx-auto max-w-7xl px-5 py-20">
        <div className="text-center">
          <Eyebrow>Find your favourite</Eyebrow>
          <h2 className="font-display text-3xl text-burgundy md:text-4xl">
            Something for Every Sweet Moment
          </h2>
          <Ornament />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cardData.map((c, i) => (
            <Link
              key={c.title}
              to={c.to}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gold/20 transition hover:-translate-y-2 hover:shadow-xl"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden bg-ivory">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-burgundy">{c.title}</h3>
                <p className="mt-2 text-sm text-cocoa/70">{c.text}</p>
                <span className="mt-4 inline-block text-sm font-medium text-berry group-hover:text-rose">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Featured desserts ──────────────────────────────────────── */}
      <div ref={revealFeatured} className="reveal bg-ivory/60 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <Eyebrow>Customer favourites to try</Eyebrow>
            <h2 className="font-display text-3xl text-burgundy md:text-4xl">Featured Desserts</h2>
            <Ornament />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map(
              (d, i) =>
                d && (
                  <div
                    key={d.name}
                    className="group overflow-hidden rounded-2xl bg-white ring-1 ring-gold/20 transition hover:-translate-y-1 hover:shadow-xl"
                    style={{ transitionDelay: `${i * 70}ms` }}
                  >
                    <div className="aspect-square overflow-hidden bg-ivory">
                      <img
                        src={d.image}
                        alt={d.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-cocoa md:text-base">{d.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-burgundy">{d.price}</p>
                      <Link
                        to="/desserts"
                        className="mt-2 inline-block text-xs font-medium text-berry hover:text-rose"
                      >
                        View Menu →
                      </Link>
                    </div>
                  </div>
                ),
            )}
          </div>
          <div className="mt-10 text-center">
            <Link to="/desserts" className={btnGold}>
              See All Desserts
            </Link>
          </div>
        </div>
      </div>

      {/* ── Infinite image marquee ──────────────────────────────────── */}
      <div className="overflow-hidden border-y border-gold/20 bg-plum py-6 marquee-wrap">
        <div className="animate-marquee flex w-max gap-4">
          {[...marqueeImgs, ...marqueeImgs].map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-32 w-32 shrink-0 rounded-xl object-cover opacity-80"
            />
          ))}
        </div>
      </div>

      {/* ── Why Baker's Castle (3D flip cards) ─────────────────────── */}
      <div ref={revealFeatures} className="reveal mx-auto max-w-7xl px-5 py-24">
        <div className="text-center">
          <Eyebrow>Why choose us</Eyebrow>
          <h2 className="font-display text-3xl text-burgundy md:text-4xl">Why Baker's Castle?</h2>
          <Ornament />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="flip-card h-56 cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={f.title}
            >
              <div className="flip-card-inner">
                {/* Front */}
                <div className="flip-card-front flex flex-col items-center justify-center gap-4 bg-white p-6 ring-1 ring-gold/25 shadow-sm">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/15"
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <f.icon className="h-7 w-7 text-gold" />
                  </div>
                  <h3 className="font-display text-xl text-burgundy text-center">{f.title}</h3>
                  <p className="text-center text-sm text-cocoa/70">{f.text}</p>
                </div>
                {/* Back */}
                <div className="flip-card-back flex flex-col items-center justify-center gap-3 bg-burgundy p-6 text-ivory">
                  <f.icon className="h-8 w-8 text-gold" />
                  <p className="text-center text-sm leading-relaxed text-ivory/90">{f.back}</p>
                  <Link
                    to="/desserts"
                    className="mt-2 text-xs font-medium text-gold underline underline-offset-2 hover:text-champagne"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Custom cake highlight ───────────────────────────────────── */}
      <div ref={revealCustom} className="reveal bg-plum py-24 text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2">
          <div className="grid grid-cols-3 gap-3">
            {customCakes.slice(1, 4).map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Custom cake inspiration ${i + 1}`}
                loading="lazy"
                decoding="async"
                className={`aspect-[3/4] w-full rounded-xl object-cover transition duration-500 hover:scale-105 ${
                  i === 1 ? "translate-y-6" : ""
                }`}
              />
            ))}
          </div>
          <div>
            <Eyebrow light>Personalised creations</Eyebrow>
            <h2 className="mt-2 font-display text-3xl md:text-5xl">
              Made Just for Your Celebration
            </h2>
            <p className="mt-5 max-w-md text-ivory/80">
              Explore custom cake inspirations for birthdays, special occasions and memorable
              celebrations. Each cake is a one-of-a-kind creation.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/custom-cakes" className={btnGold}>
                View Custom Cakes
              </Link>
              <Link
                to="/custom-cakes"
                hash="enquiry"
                className={btnOutline}
                onClick={() => {
                  setTimeout(() => {
                    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Testimonials ───────────────────────────────────────────── */}
      <div ref={revealTestimonials} className="reveal bg-ivory py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <Eyebrow>Loved by Bhopal</Eyebrow>
            <h2 className="font-display text-3xl text-burgundy md:text-4xl">What Our Guests Say</h2>
            <Ornament />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="rounded-2xl bg-white p-8 ring-1 ring-gold/25 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-cocoa/80 italic">"{t.text}"</p>
                <p className="mt-5 text-sm font-semibold text-burgundy">— {t.name}</p>
              </div>
            ))}
          </div>
        
        </div>
      </div>

      {/* ── Final CTA ──────────────────────────────────────────────── */}
      <div
        ref={revealCta}
        className="reveal relative overflow-hidden bg-burgundy py-28 text-ivory text-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(214,173,85,0.18) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl px-5">
          <Eyebrow light>Start your sweet journey</Eyebrow>
          <h2 className="mt-3 font-display text-4xl md:text-6xl">
            Life is Short — Eat <span className="text-shimmer italic">Dessert First</span>
          </h2>
          <p className="mt-6 text-ivory/70">
            Visit Baker's Castle in Arera Colony, Bhopal — or browse our menu and plan your order
            online.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/desserts" className={btnGold}>
              Browse the Menu
            </Link>
            <Link to="/contact" className={btnOutline}>
              Find Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- DESSERTS (search + filter) ---------------- */
export function Desserts() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const deferredQuery = useDeferredValue(query);

  // Search and category filter work together without blocking typing.
  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return desserts.filter(
      (d) =>
        (category === "All" || d.category === category) &&
        (q === "" || d.name.toLowerCase().includes(q)),
    );
  }, [deferredQuery, category]);

  return (
    <section id="desserts" className="min-h-[75vh] bg-ivory pt-28 pb-24 md:pt-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow>The dessert menu</Eyebrow>
          <h1 className="font-display text-4xl text-burgundy md:text-5xl">Desserts</h1>
          <Ornament />
          <p className="mx-auto max-w-xl text-cocoa/70">
            Cheesecakes, pastries, pies and more. Search by name or browse by category.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-5">
          <label className="relative w-full max-w-md">
            <span className="sr-only">Search desserts</span>
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-rose" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search desserts…"
              className="w-full rounded-full border border-gold/50 bg-white py-3 pl-11 pr-4 text-sm outline-hidden focus:border-berry focus:ring-2 focus:ring-gold/40"
            />
          </label>
          <div
            className="flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {(["All", ...categories] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  category === c
                    ? "border-berry bg-berry text-ivory"
                    : "border-gold/50 bg-white text-cocoa hover:border-rose hover:text-berry"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {results.length === 0 ? (
          <div className="mx-auto mt-14 max-w-md rounded-2xl border border-dashed border-gold/60 bg-white p-10 text-center">
            <p className="font-display text-2xl text-burgundy">No desserts found</p>
            <p className="mt-2 text-sm text-cocoa/70">
              Nothing matches "{query}"{category !== "All" ? ` in ${category}` : ""}. Try another
              name or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-5 text-sm font-medium text-berry underline"
            >
              Show all desserts
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 min-[460px]:grid-cols-2 lg:grid-cols-4">
            {results.map((d) => (
              <article
                key={d.name}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gold/20 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden bg-ivory">
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-rose">{d.category}</p>
                  <h2 className="mt-1 font-medium text-cocoa">{d.name}</h2>
                  <p className="mt-1.5 text-base font-semibold text-burgundy">{d.price}</p>
                  <div className="mt-3">
                    <DietMark egg={d.containsEgg} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- CAKES ---------------- */
export function Cakes() {
  const [egglessOnly, setEgglessOnly] = useState(false);
  const visibleCakes = useMemo(
    () => (egglessOnly ? cakes.filter((c) => c.eggless) : cakes),
    [egglessOnly],
  );

  return (
    <section id="cakes" className="min-h-[75vh] bg-burgundy pt-28 pb-24 text-ivory md:pt-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow light>From the menu</Eyebrow>
          <h1 className="font-display text-4xl md:text-5xl">Cakes</h1>
          <Ornament light />
          <p className="mx-auto max-w-xl text-ivory/75">
            Ready-to-order celebration cakes crafted for birthdays, anniversaries, and gatherings.
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-2" role="group" aria-label="Filter cakes">
          <button
            type="button"
            onClick={() => setEgglessOnly(false)}
            aria-pressed={!egglessOnly}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              !egglessOnly
                ? "border-gold bg-gold font-medium text-plum"
                : "border-gold/40 text-ivory/85 hover:border-gold"
            }`}
          >
            All Cakes ({cakes.length})
          </button>
          <button
            type="button"
            onClick={() => setEgglessOnly(true)}
            aria-pressed={egglessOnly}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              egglessOnly
                ? "border-gold bg-gold font-medium text-plum"
                : "border-gold/40 text-ivory/85 hover:border-gold"
            }`}
          >
            Eggless ({cakes.filter((c) => c.eggless).length})
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCakes.map((c) => (
            <article
              key={c.name}
              className="group overflow-hidden rounded-2xl bg-plum ring-1 ring-gold/30 transition hover:-translate-y-1 hover:ring-gold"
            >
              <div className="aspect-[4/3] overflow-hidden bg-burgundy">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h2 className="font-display text-xl">{c.name}</h2>
                  <p className="mt-1 text-sm text-champagne">Size: {c.size}</p>
                  <p className="mt-1.5 text-lg font-semibold text-gold">{c.price}</p>
                </div>
                {c.eggless && (
                  <span className="shrink-0 rounded-full border border-gold/50 px-3 py-1 text-xs text-champagne">
                    Eggless
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-gold/40 p-10 text-center">
          <h2 className="font-display text-3xl">Looking for Something Personalised?</h2>
          <Link to="/custom-cakes" className={`${btnGold} mt-6`}>
            Explore Custom Cakes
          </Link>
        </div>
      </div>
    </section>
  );
}

  const [egglessOnly, setEgglessOnly] = useState(false);
  const visibleCakes = useMemo(
    () => (egglessOnly ? cakes.filter((c) => c.eggless) : cakes),
    [egglessOnly],
  );

  return (
    <section id="cakes" className="min-h-[75vh] bg-burgundy pt-28 pb-24 text-ivory md:pt-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow light>From the menu</Eyebrow>
          <h1 className="font-display text-4xl md:text-5xl">Cakes</h1>
          <Ornament light />
          <p className="mx-auto max-w-xl text-ivory/75">
            Ready-to-order celebration cakes crafted for birthdays, anniversaries, and gatherings.
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-2" role="group" aria-label="Filter cakes">
          <button
            type="button"
            onClick={() => setEgglessOnly(false)}
            aria-pressed={!egglessOnly}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              !egglessOnly
                ? "border-gold bg-gold font-medium text-plum"
                : "border-gold/40 text-ivory/85 hover:border-gold"
            }`}
          >
            All Cakes ({cakes.length})
          </button>
          <button
            type="button"
            onClick={() => setEgglessOnly(true)}
            aria-pressed={egglessOnly}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              egglessOnly
                ? "border-gold bg-gold font-medium text-plum"
                : "border-gold/40 text-ivory/85 hover:border-gold"
            }`}
          >
            Eggless ({cakes.filter((c) => c.eggless).length})
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCakes.map((c) => (
            <article
              key={c.name}
              className="group overflow-hidden rounded-2xl bg-plum ring-1 ring-gold/30 transition hover:-translate-y-1 hover:ring-gold"
            >
              <div className="aspect-[4/3] overflow-hidden bg-burgundy">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h2 className="font-display text-xl">{c.name}</h2>
                  <p className="mt-1 text-sm text-champagne">Size: {c.size}</p>
                </div>
                {c.eggless && (
                  <span className="shrink-0 rounded-full border border-gold/50 px-3 py-1 text-xs text-champagne">
                    Eggless
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-gold/40 p-10 text-center">
          <h2 className="font-display text-3xl">Looking for Something Personalised?</h2>
          <Link to="/custom-cakes" className={`${btnGold} mt-6`}>
            Explore Custom Cakes
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CUSTOM CAKES (gallery + lightbox) ---------------- */
export function CustomCakes() {
  const [index, setIndex] = useState<number | null>(null);
  const total = customCakes.length;

  // Keyboard support for the lightbox and preloading adjacent photos for instant switching.
  useEffect(() => {
    if (index === null || total === 0) return;

    const preload = (idx: number) => {
      const src = customCakes[idx];
      if (!src) return;
      const img = new Image();
      img.src = src;
    };
    preload((index + 1) % total);
    preload((index - 1 + total) % total);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % total));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + total) % total));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, total]);

  return (
    <section id="custom-cakes" className="min-h-[75vh] bg-ivory pt-28 pb-24 md:pt-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow>Custom cake inspiration</Eyebrow>
          <h1 className="font-display text-4xl text-burgundy md:text-5xl">
            Your Celebration, Your Cake
          </h1>
          <Ornament />
          <p className="mx-auto max-w-2xl text-cocoa/70">
            Every celebration has its own story. Explore custom cake inspirations and get in touch
            to discuss a creation for your special occasion.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {customCakes.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white ring-1 ring-gold/30"
              aria-label={`Open custom cake inspiration ${i + 1}`}
            >
              <img
                src={src}
                alt={`Custom cake inspiration ${i + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-plum/90 to-transparent p-3 text-left font-script text-lg italic text-champagne opacity-0 transition group-hover:opacity-100">
                Custom Cake Inspiration
              </span>
            </button>
          ))}
        </div>

        <EnquiryForm />
      </div>

      {index !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-plum/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Custom cake photo"
          onClick={() => setIndex(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((index - 1 + total) % total);
            }}
            className="absolute left-3 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="text-center">
            <img
              src={customCakes[index]}
              alt={`Custom cake inspiration ${index + 1}`}
              decoding="async"
              className="max-h-[80vh] max-w-[85vw] rounded-xl object-contain"
            />
            <figcaption className="mt-3 font-script text-lg italic text-champagne">
              Custom Cake Inspiration · {index + 1} / {total}
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setIndex((index + 1) % total);
            }}
            className="absolute right-3 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------------- ENQUIRY FORM (validated prototype) ---------------- */
function EnquiryForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentName, setSentName] = useState<string | null>(null);
  const todayIso = getLocalTodayIso();

  function clearError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    const next = validateEnquiry(
      {
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        occasion: get("occasion"),
        date: get("date"),
        design: get("design"),
      },
      todayIso,
    );
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSentName(get("name").trim());
      e.currentTarget.reset();
    }
  }

  const field =
    "mt-1 w-full rounded-lg border bg-white px-4 py-3 text-sm outline-hidden focus:ring-2 focus:ring-gold/40";
  const cls = (k: keyof FormErrors) =>
    `${field} ${errors[k] ? "border-destructive" : "border-gold/40 focus:border-berry"}`;
  const Err = ({ k }: { k: keyof FormErrors }) =>
    errors[k] ? (
      <p id={`err-${k}`} className="mt-1 text-xs text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <div
      id="enquiry"
      className="mt-20 grid overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gold/30 lg:grid-cols-[2fr_3fr]"
    >
      <div className="bg-berry p-10 text-ivory">
        <Eyebrow light>Let's create together</Eyebrow>
        <h2 className="mt-2 font-display text-3xl">Custom Cake Enquiry</h2>
        <p className="mt-4 text-sm text-ivory/80">
          Share your occasion, date and design ideas. Reference photos help us understand the look
          you have in mind.
        </p>
      
      </div>
      {sentName ? (
        <div className="flex flex-col items-center justify-center p-10 text-center" role="status">
          <p className="font-display text-3xl text-burgundy">Thank you, {sentName}!</p>
          <p className="mt-3 max-w-sm text-sm text-cocoa/70">
            Your enquiry passed all checks. As this site is a project prototype, it has not been
            sent to Baker's Castle.
          </p>
          <button
            type="button"
            onClick={() => setSentName(null)}
            className="mt-6 text-sm font-medium text-berry underline"
          >
            Make another enquiry
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="grid gap-5 p-8 sm:grid-cols-2 md:p-10">
          <label className="text-sm font-medium">
            Name *
            <input
              name="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "err-name" : undefined}
              onChange={() => clearError("name")}
              className={cls("name")}
            />
            <Err k="name" />
          </label>
          <label className="text-sm font-medium">
            Email *
            <input
              name="email"
              type="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "err-email" : undefined}
              onChange={() => clearError("email")}
              className={cls("email")}
            />
            <Err k="email" />
          </label>
          <label className="text-sm font-medium">
            Phone (optional)
            <input
              name="phone"
              type="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "err-phone" : undefined}
              onChange={() => clearError("phone")}
              className={cls("phone")}
            />
            <Err k="phone" />
          </label>
          <label className="text-sm font-medium">
            Occasion *
            <select
              name="occasion"
              defaultValue=""
              aria-invalid={Boolean(errors.occasion)}
              aria-describedby={errors.occasion ? "err-occasion" : undefined}
              onChange={() => clearError("occasion")}
              className={cls("occasion")}
            >
              <option value="" disabled>
                Select an occasion
              </option>
              {["Birthday", "Anniversary", "Wedding / Engagement", "Baby Shower", "Other"].map(
                (o) => (
                  <option key={o}>{o}</option>
                ),
              )}
            </select>
            <Err k="occasion" />
          </label>
          <label className="text-sm font-medium">
            Preferred date *
            <input
              name="date"
              type="date"
              min={todayIso}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "err-date" : undefined}
              onChange={() => clearError("date")}
              className={cls("date")}
            />
            <Err k="date" />
          </label>
          <label className="text-sm font-medium">
            Size or servings (optional)
            <input
              name="size"
              placeholder="e.g. 1 kg or 15 people"
              className={`${field} border-gold/40`}
            />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Preferred flavour (optional)
            <input name="flavour" className={`${field} border-gold/40`} />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Design description *
            <textarea
              name="design"
              rows={4}
              aria-invalid={Boolean(errors.design)}
              aria-describedby={errors.design ? "err-design" : undefined}
              onChange={() => clearError("design")}
              className={cls("design")}
            />
            <Err k="design" />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Reference image (optional)
            <input
              name="reference"
              type="file"
              accept="image/*"
              className="mt-1 block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-ivory file:px-4 file:py-2 file:text-berry"
            />
          </label>
          <button type="submit" className={`${btnGold} sm:col-span-2`}>
            Submit Enquiry
          </button>
        </form>
      )}
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section id="about" className="min-h-[75vh] bg-plum pt-28 pb-24 text-ivory md:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <img
          src={desserts.find((d) => d.name === "Italian Tiramisu")?.image}
          alt="Italian Tiramisu"
          loading="lazy"
          decoding="async"
          className="aspect-square w-full rounded-3xl object-cover ring-1 ring-gold/40"
        />
        <div>
          <Eyebrow light>Our little castle</Eyebrow>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">
            A Little More About Baker's Castle
          </h1>
          <Ornament light />
          <p className="text-ivory/80">
            Baker's Castle is a dessert and cake shop in Arera Colony, Bhopal. Its menu brings
            together creamy cheesecakes, rich chocolate pastries, warm cinnamon rolls, pies and
            celebration cakes — along with custom cakes designed around special occasions.
          </p>
          <p className="mt-4 text-ivory/80">
            Whether it's a slice for yourself or a centrepiece for a celebration, there's always
            something sweet to discover.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/desserts" className={btnGold}>
              Browse Desserts
            </Link>
            <Link to="/custom-cakes" className={btnOutline}>
              Custom Cakes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  const infoCards = [
    {
      icon: Phone,
      title: "Phone & WhatsApp",
      content: (
        <div className="mt-2 space-y-1 text-sm text-cocoa/70">
          <a href="tel:+919669001788" className="block hover:text-berry">
            📞 +91 96690 01788
          </a>
          <a
            href="https://wa.me/919669001788"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-berry"
          >
            💬 WhatsApp: +91 96690 01788
          </a>
          <a
            href="https://wa.me/918319510212"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-berry"
          >
            💬 WhatsApp (Instagram): +91 83195 10212
          </a>
          <a href="tel:+917554297877" className="block hover:text-berry">
            📞 Mappls: +91 755 429 7877
          </a>
        </div>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <a
          href="mailto:bakerscastle10@gmail.com"
          className="mt-2 block text-sm text-berry hover:text-rose"
        >
          bakerscastle10@gmail.com
        </a>
      ),
    },
    {
      icon: MapPin,
      title: "Address",
      content: (
        <a
          href="https://maps.google.com/?q=E-5/33,+Arera+Colony,+Bhopal,+MP+462016"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block text-sm text-cocoa/70 hover:text-berry"
        >
          E-5/33, near Apex Bank, above Ujjeevan Bank,
          <br />
          E-5, Arera Colony, Bhopal,
          <br />
          Madhya Pradesh 462016
        </a>
      ),
    },
    {
      icon: Clock,
      title: "Hours",
      content: (
        <p className="mt-2 text-sm text-cocoa/70">
          Monday – Sunday
          <br />
          <span className="font-semibold text-burgundy">11:00 AM – 10:00 PM</span>
        </p>
      ),
    },
  ];

  return (
    <section id="contact" className="min-h-[75vh] bg-ivory pt-28 pb-24 md:pt-32">
      <div className="mx-auto max-w-5xl px-5">
        <div className="text-center">
          <Eyebrow>Come say hello</Eyebrow>
          <h1 className="font-display text-4xl text-burgundy md:text-5xl">Contact</h1>
          <Ornament />
          <p className="mx-auto max-w-xl text-cocoa/70">
            Visit Baker's Castle in Arera Colony, Bhopal. We're open every day — walk in or reach
            out online.
          </p>
        </div>

        {/* Info cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {infoCards.map(({ icon: Icon, title, content }) => (
            <div key={title} className="rounded-2xl bg-white p-8 ring-1 ring-gold/30 shadow-sm">
              <Icon className="h-7 w-7 text-gold" />
              <h2 className="mt-3 font-display text-xl text-burgundy">{title}</h2>
              {content}
            </div>
          ))}
        </div>

        {/* Social links */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            {
              label: "Instagram",
              href: "https://www.instagram.com/bakerscastle_/",
              icon: Instagram,
              handle: "@bakerscastle_",
            },
            {
              label: "Facebook",
              href: "https://www.facebook.com/bakerscastlebhopal/",
              icon: null,
              handle: "Baker's Castle Bhopal",
            },
            {
              label: "JustDial",
              href: "https://www.justdial.com/Bhopal/Bakers-Castle-Near-Apex-Bank-Above-Sukh-Sagar-Restaurantopposite-Hakeems-Near-Archie-S-Gallery-Arera-Colony/0755PX755-X755-180112121158-A4X4_BZDET/reviews",
              icon: null,
              handle: "JustDial Reviews",
            },
            {
              label: "Mappls",
              href: "https://www.mappls.com/4n462n",
              icon: MapPin,
              handle: "Find on Mappls",
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-5 ring-1 ring-gold/20 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              {s.icon ? (
                <s.icon className="h-6 w-6 text-gold" />
              ) : (
                <span className="text-xl">🌐</span>
              )}
              <span className="text-xs font-semibold text-burgundy">{s.label}</span>
              <span className="text-xs text-cocoa/60">{s.handle}</span>
            </a>
          ))}
        </div>

        {/* Google Map embed */}
        <div className="mt-10 overflow-hidden rounded-2xl ring-1 ring-gold/30 shadow-sm">
          <iframe
            title="Baker's Castle location"
            src="https://maps.google.com/maps?q=E-5%2F33+Arera+Colony+Bhopal&output=embed"
            width="100%"
            height="340"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            to="/custom-cakes"
            hash="enquiry"
            className={btnGold}
            onClick={() => {
              setTimeout(() => {
                document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
          >
            Make a Custom Cake Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
