import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg.asset.json";
import { navItems } from "@/data/navigation";
import { withBase } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-gold/30 bg-berry shadow-lg" : "border-transparent bg-berry/95"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-2"
      >
        <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={withBase(logo.url)}
            alt="Baker's Castle logo"
            width={56}
            height={56}
            decoding="async"
            className="h-14 w-14 rounded-full object-contain"
          />
          <span className="hidden font-display text-lg text-ivory sm:inline">Baker's Castle</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="relative py-1 text-sm tracking-wide transition-colors"
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? "text-gold" : "text-ivory/85 hover:text-champagne"}>
                      {item.label}
                    </span>
                    {isActive && <span className="absolute -bottom-1 left-0 h-px w-full bg-gold" />}
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/custom-cakes"
            hash="enquiry"
            className="hidden rounded-full border border-gold bg-gold px-5 py-2 text-sm font-medium text-plum transition hover:bg-champagne sm:inline-block"
          >
            Enquire Now
          </Link>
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
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="block border-b border-ivory/10 py-3"
              >
                {({ isActive }) => (
                  <span className={isActive ? "font-medium text-gold" : "text-ivory"}>
                    {item.label}
                  </span>
                )}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/custom-cakes"
              hash="enquiry"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-gold py-3 text-center font-medium text-plum"
            >
              Enquire Now
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
