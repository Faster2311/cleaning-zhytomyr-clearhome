import useReveal from "../hooks/useReveal";
import { problems } from "../data/content";

export default function Problem() {
  const root = useReveal();
  return (
    <section ref={root} className="container-px py-16 lg:py-24">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Знайомі ситуації?</h2>
        <p className="mt-3 text-ink/65">Ось чому квартирні мешканці Житомира звертаються до клінінгу, а не беруться прибирати самі.</p>
      </div>
      <div className="mt-10 grid md:grid-cols-2 gap-4">
        {problems.map((p, i) => (
          <div key={i} className="reveal flex items-start gap-3 rounded-2xl bg-paper p-5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent font-bold text-sm">
              {i + 1}
            </span>
            <p className="text-ink/80">{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
