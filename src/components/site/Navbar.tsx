import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg.asset.json";
import { withBase } from "@/lib/utils";

export const sections = [
  { id: "home", label: "Home" },
  { id: "desserts", label: "Desserts" },
  { id: "cakes", label: "Cakes" },
  { id: "custom-cakes", label: "Custom Cakes" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav link for whichever section is currently on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const linkClass = (id: string) =>
    `relative py-1 text-sm tracking-wide transition-colors ${
      active === id ? "text-gold" : "text-ivory/85 hover:text-champagne"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${
        scrolled ? "border-gold/30 bg-berry/95 shadow-lg backdrop-blur" : "border-transparent bg-berry/70 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-2">
        <a href="#home" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src={withBase(logo.url)} alt="Baker's Castle logo" className="h-14 w-14 rounded-full object-contain" />
          <span className="hidden font-display text-lg text-ivory sm:inline">Baker's Castle</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={linkClass(s.id)} aria-current={active === s.id ? "true" : undefined}>
                {s.label}
                {active === s.id && <span className="absolute -bottom-1 left-0 h-px w-full bg-gold" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#enquiry"
            className="hidden rounded-full border border-gold bg-gold px-5 py-2 text-sm font-medium text-plum transition hover:bg-champagne sm:inline-block"
          >
            Enquire Now
          </a>
          <button
            type="button"
            className="rounded-md p-2 text-ivory lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-gold/20 bg-berry px-5 pb-5 lg:hidden">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={`block border-b border-ivory/10 py-3 ${active === s.id ? "text-gold" : "text-ivory"}`}
              >
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#enquiry"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-gold py-3 text-center font-medium text-plum"
            >
              Enquire Now
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
