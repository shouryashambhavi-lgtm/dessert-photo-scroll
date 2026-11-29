import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import logo from "@/assets/logo.jpg.asset.json";
import { navItems } from "@/data/navigation";
import { withBase } from "@/lib/utils";

const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-medium text-plum transition hover:bg-champagne focus-visible:outline-2 focus-visible:outline-champagne";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const shouldShow = window.scrollY > 500;
      setShowTop((prev) => (prev === shouldShow ? prev : shouldShow));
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
    <>
      <section className="bg-berry py-16 text-center text-ivory md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="font-display text-3xl md:text-5xl">Something Sweet Is Waiting for You.</h2>
          <Link to="/desserts" className={`${btnGold} mt-8`}>
            Explore Our Menu
          </Link>
        </div>
      </section>

      <footer className="bg-burgundy py-12 text-ivory/75">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 text-center">
          <img
            src={withBase(logo.url)}
            alt="Baker's Castle logo"
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="h-20 w-20 rounded-full object-contain"
          />
          <p className="font-script text-xl italic text-champagne">
            Baker's Castle · Arera Colony, Bhopal
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-ivory/80 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="max-w-xl text-xs text-ivory/65">
            An independent academic website-development project. This is not the official website of
            Baker's Castle and has not been commissioned or approved by the business.
          </p>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 rounded-full bg-gold p-3 text-plum shadow-lg transition hover:bg-champagne"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
