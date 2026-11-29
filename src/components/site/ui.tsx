import type { ReactNode } from "react";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`font-script text-xl italic ${light ? "text-champagne" : "text-rose"}`}>
      {children}
    </p>
  );
}

export function Ornament({ light = false }: { light?: boolean }) {
  return (
    <div className="my-4 flex items-center justify-center gap-3" aria-hidden="true">
      <span className={`h-px w-12 ${light ? "bg-gold/60" : "bg-gold"}`} />
      <span className="h-2 w-2 rotate-45 border border-gold" />
      <span className={`h-px w-12 ${light ? "bg-gold/60" : "bg-gold"}`} />
    </div>
  );
}

export function DietMark({ egg }: { egg: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        egg ? "bg-rose/15 text-berry" : "bg-veg/10 text-veg"
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${egg ? "bg-rose" : "bg-veg"}`} />
      {egg ? "Contains egg" : "Veg"}
    </span>
  );
}
