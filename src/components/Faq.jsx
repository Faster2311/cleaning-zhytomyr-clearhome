import { useState } from "react";
import useReveal from "../hooks/useReveal";
import { faq } from "../data/content";

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="reveal border-b border-black/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left min-h-[44px]"
      >
        <span className="font-semibold text-ink">{item.q}</span>
        <span className={`shrink-0 text-2xl text-primary transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && <p className="pb-5 text-ink/65 leading-relaxed">{item.a}</p>}
    </div>
  );
}

export default function Faq() {
  const root = useReveal();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" ref={root} className="container-px py-16 lg:py-24 bg-paper">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Питання і відповіді</h2>
      </div>
      <div className="mt-8 max-w-3xl">
        {faq.map((item, i) => (
          <FaqItem key={item.q} item={item} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)} />
        ))}
      </div>
    </section>
  );
}
