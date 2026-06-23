import useReveal from "../hooks/useReveal";
import { advantages } from "../data/content";

export default function Advantages() {
  const root = useReveal();
  return (
    <section ref={root} className="container-px py-16 lg:py-24 bg-white">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Чому обирають ClearHome</h2>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        {advantages.map((a, i) => (
          <div key={a.title} className="reveal rounded-2xl border border-black/5 p-6 hover:border-primary/30 transition-colors">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              {String(i + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-4 text-lg font-bold text-ink">{a.title}</h3>
            <p className="mt-2 text-sm text-ink/65 leading-relaxed">{a.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
