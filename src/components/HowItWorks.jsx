import useReveal from "../hooks/useReveal";
import { steps } from "../data/content";

export default function HowItWorks() {
  const root = useReveal();
  return (
    <section id="how" ref={root} className="container-px py-16 lg:py-24 bg-white">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Як ми працюємо</h2>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="reveal relative">
            <div className="text-5xl font-extrabold text-secondary/15">{i + 1}</div>
            <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm text-ink/65 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
