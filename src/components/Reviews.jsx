import useReveal from "../hooks/useReveal";
import { reviews } from "../data/content";

export default function Reviews() {
  const root = useReveal();
  return (
    <section ref={root} className="container-px py-16 lg:py-24 bg-white">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Відгуки клієнтів</h2>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <blockquote key={r.name} className="reveal rounded-2xl bg-paper p-6">
            <p className="text-ink/80 leading-relaxed">"{r.text}"</p>
            <footer className="mt-4 text-sm font-semibold text-secondary">
              {r.name} · {r.city}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
