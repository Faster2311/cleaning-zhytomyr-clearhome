import { useState, useEffect } from "react";
import { business } from "../data/content";

const NAV = [
  { id: "services", label: "Послуги" },
  { id: "how", label: "Як працюємо" },
  { id: "portfolio", label: "Роботи" },
  { id: "faq", label: "Питання" },
  { id: "contacts", label: "Контакти" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-white/0"
      }`}
    >
      <div className="container-px flex items-center justify-between h-16 lg:h-20">
        <button onClick={() => go("hero")} className="flex items-center gap-2 font-extrabold text-lg lg:text-xl text-secondary">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">CH</span>
          {business.name}
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-ink/80">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} className="hover:text-primary transition-colors">
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={business.phoneHref} className="text-secondary font-semibold text-sm">{business.phone}</a>
          <button
            onClick={() => go("cta")}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600 transition-colors"
          >
            Залишити заявку
          </button>
        </div>

        <button
          aria-label="Меню"
          className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg text-secondary"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-black/5 shadow-lg">
          <nav className="flex flex-col p-4 gap-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="text-left py-3 px-2 rounded-lg text-base font-medium text-ink/85 hover:bg-paper min-h-[44px]"
              >
                {n.label}
              </button>
            ))}
            <a href={business.phoneHref} className="py-3 px-2 text-secondary font-semibold">{business.phone}</a>
            <button
              onClick={() => go("cta")}
              className="mt-2 rounded-full bg-accent px-5 py-3 text-base font-semibold text-white min-h-[44px]"
            >
              Залишити заявку
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
