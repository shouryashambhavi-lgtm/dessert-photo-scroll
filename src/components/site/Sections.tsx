import { useEffect, useMemo, useState } from "react";
import { Search, X, ChevronLeft, ChevronRight, Instagram, MapPin, ArrowUp } from "lucide-react";
import { desserts, cakes, categories, customCakes, type Category } from "@/data/menu";
import logo from "@/assets/logo.jpg.asset.json";
import { withBase } from "@/lib/utils";
import { Eyebrow, Ornament, DietMark } from "./ui";

const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-medium text-plum transition hover:bg-champagne focus-visible:outline-2 focus-visible:outline-champagne";
const btnOutline =
  "inline-flex items-center justify-center rounded-full border border-champagne/70 px-7 py-3 text-sm font-medium text-ivory transition hover:bg-ivory/10";

/* ---------------- HOME ---------------- */
export function Hero() {
  const heroImg = cakes[1]?.image ?? "";
  const featured = [desserts[1], desserts[16], desserts[12], desserts[19]].filter(Boolean);
  const cardData = [
    { title: "Desserts", text: "Cheesecakes, pastries, pies, cinnamon rolls and more.", img: desserts[0]?.image, href: "#desserts" },
    { title: "Celebration Cakes", text: "Ready-to-order cakes for birthdays and gatherings.", img: cakes[0]?.image, href: "#cakes" },
    { title: "Custom Cakes", text: "Inspiration for cakes made around your celebration.", img: customCakes[0], href: "#custom-cakes" },
  ];

  return (
    <section id="home">
      <div className="relative overflow-hidden bg-burgundy pt-28 pb-20 text-ivory md:pt-36 md:pb-28">
        <div className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-rose/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow light>Royal treats from Arera Colony, Bhopal</Eyebrow>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">
              Where Every Treat Feels Like a <span className="italic text-gold">Celebration</span>
            </h1>
            <p className="mt-6 max-w-lg text-ivory/80">
              Discover delightful desserts, indulgent cakes and personalised creations made for life's sweetest moments.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#desserts" className={btnGold}>Explore Desserts</a>
              <a href="#custom-cakes" className={btnOutline}>Discover Custom Cakes</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] border border-gold/40" />
            <img src={heroImg} alt="Eggless Chocolate Truffle Cake" className="relative aspect-[4/5] w-full rounded-[1.6rem] object-cover shadow-2xl" />
            <p className="absolute -bottom-5 left-6 rounded-full bg-plum px-5 py-2 font-script text-lg italic text-champagne shadow-lg">
              Eggless Chocolate Truffle Cake
            </p>
          </div>
        </div>
      </div>

      {/* Featured categories */}
      <div className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-center">
          <Eyebrow>Find your favourite</Eyebrow>
          <h2 className="font-display text-3xl text-burgundy md:text-4xl">Something for Every Sweet Moment</h2>
          <Ornament />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {cardData.map((c) => (
            <a key={c.title} href={c.href} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gold/20 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-burgundy">{c.title}</h3>
                <p className="mt-2 text-sm text-cocoa/70">{c.text}</p>
                <span className="mt-4 inline-block text-sm font-medium text-berry group-hover:text-rose">Explore →</span>
              </div>
            </a>
          ))}
        </div>

        {/* Featured desserts */}
        <div className="mt-20 text-center">
          <Eyebrow>Customer favourites to try</Eyebrow>
          <h2 className="font-display text-3xl text-burgundy md:text-4xl">Featured Desserts</h2>
          <Ornament />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featured.map((d) => d && (
            <div key={d.name} className="overflow-hidden rounded-2xl bg-white ring-1 ring-gold/20">
              <img src={d.image} alt={d.name} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-medium text-cocoa md:text-base">{d.name}</h3>
                <a href="#desserts" className="mt-2 inline-block text-xs font-medium text-berry hover:text-rose">View Menu →</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom cake highlight */}
      <div className="bg-plum py-20 text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2">
          <div className="grid grid-cols-3 gap-3">
            {customCakes.slice(1, 4).map((src, i) => (
              <img key={src} src={src} alt="Custom cake inspiration" loading="lazy" className={`aspect-[3/4] w-full rounded-xl object-cover ${i === 1 ? "translate-y-6" : ""}`} />
            ))}
          </div>
          <div>
            <Eyebrow light>Personalised creations</Eyebrow>
            <h2 className="mt-2 font-display text-3xl md:text-5xl">Made Just for Your Celebration</h2>
            <p className="mt-5 max-w-md text-ivory/80">
              Explore custom cake inspirations for birthdays, special occasions and memorable celebrations.
            </p>
            <a href="#custom-cakes" className={`${btnGold} mt-8`}>View Custom Cakes</a>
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

  // Search and category filter work together.
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return desserts.filter(
      (d) => (category === "All" || d.category === category) && (q === "" || d.name.toLowerCase().includes(q)),
    );
  }, [query, category]);

  return (
    <section id="desserts" className="bg-ivory py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow>The dessert menu</Eyebrow>
          <h2 className="font-display text-4xl text-burgundy md:text-5xl">Desserts</h2>
          <Ornament />
          <p className="mx-auto max-w-xl text-cocoa/70">Cheesecakes, pastries, pies and more. Search by name or browse by category.</p>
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
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
            {(["All", ...categories] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  category === c ? "border-berry bg-berry text-ivory" : "border-gold/50 bg-white text-cocoa hover:border-rose hover:text-berry"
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
              Nothing matches "{query}"{category !== "All" ? ` in ${category}` : ""}. Try another name or category.
            </p>
            <button type="button" onClick={() => { setQuery(""); setCategory("All"); }} className="mt-5 text-sm font-medium text-berry underline">
              Show all desserts
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 min-[460px]:grid-cols-2 lg:grid-cols-4">
            {results.map((d) => (
              <article key={d.name} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gold/20 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-rose">{d.category}</p>
                  <h3 className="mt-1 font-medium text-cocoa">{d.name}</h3>
                  <div className="mt-3"><DietMark egg={d.containsEgg} /></div>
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
  return (
    <section id="cakes" className="bg-burgundy py-24 text-ivory">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow light>From the menu</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl">Cakes</h2>
          <Ornament light />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cakes.map((c) => (
            <article key={c.name} className="group overflow-hidden rounded-2xl bg-plum ring-1 ring-gold/30 transition hover:-translate-y-1 hover:ring-gold">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h3 className="font-display text-xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-champagne">Size: {c.size}</p>
                </div>
                {c.eggless && <span className="shrink-0 rounded-full border border-gold/50 px-3 py-1 text-xs text-champagne">Eggless</span>}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 rounded-3xl border border-gold/40 p-10 text-center">
          <h3 className="font-display text-3xl">Looking for Something Personalised?</h3>
          <a href="#custom-cakes" className={`${btnGold} mt-6`}>Explore Custom Cakes</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CUSTOM CAKES (gallery + lightbox) ---------------- */
export function CustomCakes() {
  const [index, setIndex] = useState<number | null>(null);
  const total = customCakes.length;

  // Keyboard support for the lightbox: Esc closes, arrows move.
  useEffect(() => {
    if (index === null) return;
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
    <section id="custom-cakes" className="bg-ivory py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="text-center">
          <Eyebrow>Custom cake inspiration</Eyebrow>
          <h2 className="font-display text-4xl text-burgundy md:text-5xl">Your Celebration, Your Cake</h2>
          <Ornament />
          <p className="mx-auto max-w-2xl text-cocoa/70">
            Every celebration has its own story. Explore custom cake inspirations and get in touch to discuss a creation for your special occasion.
          </p>
        </div>

        <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4">
          {customCakes.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl ring-1 ring-gold/30"
              aria-label={`Open custom cake inspiration ${i + 1}`}
            >
              <img src={src} alt={`Custom cake inspiration ${i + 1}`} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-plum/90 to-transparent p-3 text-left font-script text-lg italic text-champagne opacity-0 transition group-hover:opacity-100">
                Custom Cake Inspiration
              </span>
            </button>
          ))}
        </div>

        <EnquiryForm />
      </div>

      {index !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-plum/95 p-4" role="dialog" aria-modal="true" aria-label="Custom cake photo" onClick={() => setIndex(null)}>
          <button type="button" aria-label="Close" onClick={() => setIndex(null)} className="absolute right-4 top-4 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20">
            <X className="h-6 w-6" />
          </button>
          <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + total) % total); }} className="absolute left-3 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="text-center">
            <img src={customCakes[index]} alt={`Custom cake inspiration ${index + 1}`} className="max-h-[80vh] max-w-[85vw] rounded-xl object-contain" />
            <figcaption className="mt-3 font-script text-lg italic text-champagne">Custom Cake Inspiration · {index + 1} / {total}</figcaption>
          </figure>
          <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % total); }} className="absolute right-3 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------------- ENQUIRY FORM (validated prototype) ---------------- */
type FormErrors = Partial<Record<"name" | "email" | "phone" | "occasion" | "date" | "design", string>>;

function EnquiryForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [sentName, setSentName] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: FormErrors = {};
    if (get("name").length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next.email = "Please enter a valid email address.";
    if (get("phone") !== "" && !/^[+\d][\d\s-]{6,}$/.test(get("phone"))) next.phone = "Please enter a valid phone number.";
    if (get("occasion") === "") next.occasion = "Please tell us the occasion.";
    const date = get("date");
    if (date === "") next.date = "Please choose a preferred date.";
    else if (new Date(date) < new Date(new Date().toDateString())) next.date = "Please choose a date in the future.";
    if (get("design").length < 10) next.design = "Please describe your design (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSentName(get("name"));
      e.currentTarget.reset();
    }
  }

  const field = "mt-1 w-full rounded-lg border bg-white px-4 py-3 text-sm outline-hidden focus:ring-2 focus:ring-gold/40";
  const cls = (k: keyof FormErrors) => `${field} ${errors[k] ? "border-destructive" : "border-gold/40 focus:border-berry"}`;
  const Err = ({ k }: { k: keyof FormErrors }) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);

  return (
    <div id="enquiry" className="mt-20 grid overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gold/30 lg:grid-cols-[2fr_3fr]">
      <div className="bg-berry p-10 text-ivory">
        <Eyebrow light>Let's create together</Eyebrow>
        <h3 className="mt-2 font-display text-3xl">Custom Cake Enquiry</h3>
        <p className="mt-4 text-sm text-ivory/80">Share your occasion, date and design ideas. Reference photos help us understand the look you have in mind.</p>
        <p className="mt-8 rounded-xl border border-gold/40 p-4 text-xs text-champagne">
          Note: this is an academic prototype. Enquiries are not sent to the bakery.
        </p>
      </div>
      {sentName ? (
        <div className="flex flex-col items-center justify-center p-10 text-center" role="status">
          <p className="font-display text-3xl text-burgundy">Thank you, {sentName}!</p>
          <p className="mt-3 max-w-sm text-sm text-cocoa/70">Your enquiry passed all checks. As this site is a project prototype, it has not been sent to Baker's Castle.</p>
          <button type="button" onClick={() => setSentName(null)} className="mt-6 text-sm font-medium text-berry underline">Make another enquiry</button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="grid gap-5 p-8 sm:grid-cols-2 md:p-10">
          <label className="text-sm font-medium">Name *<input name="name" className={cls("name")} /><Err k="name" /></label>
          <label className="text-sm font-medium">Email *<input name="email" type="email" className={cls("email")} /><Err k="email" /></label>
          <label className="text-sm font-medium">Phone (optional)<input name="phone" type="tel" className={cls("phone")} /><Err k="phone" /></label>
          <label className="text-sm font-medium">Occasion *
            <select name="occasion" defaultValue="" className={cls("occasion")}>
              <option value="" disabled>Select an occasion</option>
              {["Birthday", "Anniversary", "Wedding / Engagement", "Baby Shower", "Other"].map((o) => <option key={o}>{o}</option>)}
            </select><Err k="occasion" />
          </label>
          <label className="text-sm font-medium">Preferred date *<input name="date" type="date" className={cls("date")} /><Err k="date" /></label>
          <label className="text-sm font-medium">Size or servings (optional)<input name="size" placeholder="e.g. 1 kg or 15 people" className={`${field} border-gold/40`} /></label>
          <label className="text-sm font-medium sm:col-span-2">Preferred flavour (optional)<input name="flavour" className={`${field} border-gold/40`} /></label>
          <label className="text-sm font-medium sm:col-span-2">Design description *<textarea name="design" rows={4} className={cls("design")} /><Err k="design" /></label>
          <label className="text-sm font-medium sm:col-span-2">Reference image (optional)<input name="reference" type="file" accept="image/*" className="mt-1 block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-ivory file:px-4 file:py-2 file:text-berry" /></label>
          <button type="submit" className={`${btnGold} sm:col-span-2`}>Submit Enquiry</button>
        </form>
      )}
    </div>
  );
}

/* ---------------- ABOUT ---------------- */
export function About() {
  return (
    <section id="about" className="bg-plum py-24 text-ivory">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <img src={desserts.find((d) => d.name === "Italian Tiramisu")?.image} alt="Italian Tiramisu" loading="lazy" className="aspect-square w-full rounded-3xl object-cover ring-1 ring-gold/40" />
        <div>
          <Eyebrow light>Our little castle</Eyebrow>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">A Little More About Baker's Castle</h2>
          <Ornament light />
          <p className="text-ivory/80">
            Baker's Castle is a dessert and cake shop in Arera Colony, Bhopal. Its menu brings together creamy cheesecakes,
            rich chocolate pastries, warm cinnamon rolls, pies and celebration cakes — along with custom cakes designed around special occasions.
          </p>
          <p className="mt-4 text-ivory/80">
            Whether it's a slice for yourself or a centrepiece for a celebration, there's always something sweet to discover.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT + FOOTER ---------------- */
export function Contact() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section id="contact" className="bg-ivory py-24">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Eyebrow>Come say hello</Eyebrow>
          <h2 className="font-display text-4xl text-burgundy md:text-5xl">Contact</h2>
          <Ornament />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 ring-1 ring-gold/30">
              <MapPin className="mx-auto h-7 w-7 text-gold" />
              <h3 className="mt-3 font-display text-xl text-burgundy">Location</h3>
              <p className="mt-2 text-sm text-cocoa/70">Baker's Castle, Arera Colony,<br />Bhopal, Madhya Pradesh, India</p>
            </div>
            <a href="https://www.instagram.com/bakerscastle_/" target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white p-8 ring-1 ring-gold/30 transition hover:-translate-y-1 hover:shadow-lg">
              <Instagram className="mx-auto h-7 w-7 text-gold" />
              <h3 className="mt-3 font-display text-xl text-burgundy">Instagram</h3>
              <p className="mt-2 text-sm text-berry">@bakerscastle_</p>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-berry py-20 text-center text-ivory">
        <h2 className="font-display text-3xl md:text-5xl">Something Sweet Is Waiting for You.</h2>
        <a href="#desserts" className={`${btnGold} mt-8`}>Explore Our Menu</a>
      </section>

      <footer className="bg-burgundy py-12 text-ivory/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 text-center">
          <img src={withBase(logo.url)} alt="Baker's Castle logo" className="h-20 w-20 rounded-full object-contain" />
          <p className="font-script text-xl italic text-champagne">Baker's Castle · Arera Colony, Bhopal</p>
          <p className="max-w-xl text-xs">
            An independent academic website-development project. This is not the official website of Baker's Castle and has not been commissioned or approved by the business.
          </p>
        </div>
      </footer>

      {showTop && (
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-40 rounded-full bg-gold p-3 text-plum shadow-lg transition hover:bg-champagne">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
