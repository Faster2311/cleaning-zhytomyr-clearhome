import useReveal from "../hooks/useReveal";

const COUNTERS = [
  { value: "5000+", label: "прибирань виконано" },
  { value: "3 год", label: "генеральне прибирання 2-кімнатної" },
  { value: "97%", label: "клієнтів задоволені якістю" },
  { value: "15 хв", label: "відповідаємо на заявку" },
];

export default function Counters() {
  const root = useReveal();
  return (
    <section ref={root} className="bg-secondary">
      <div className="container-px grid grid-cols-2 lg:grid-cols-4 gap-6 py-12 lg:py-16">
        {COUNTERS.map((c) => (
          <div key={c.label} className="reveal text-center text-white">
            <div className="text-3xl lg:text-4xl font-extrabold">{c.value}</div>
            <div className="mt-1 text-sm text-white/75">{c.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
