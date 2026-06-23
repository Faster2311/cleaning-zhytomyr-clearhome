import useReveal from "../hooks/useReveal";
import LeadForm from "./LeadForm";
import cta1 from "../assets/img/cta1.webp";

export default function Cta() {
  const root = useReveal();
  return (
    <section id="cta" ref={root} className="relative bg-secondary">
      <div className="container-px py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div className="reveal text-white">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">
            Перше прибирання — знижка 20%
          </span>
          <h2 className="mt-5 text-2xl lg:text-4xl font-extrabold leading-tight">
            Залиште заявку — підберемо час протягом 15 хвилин
          </h2>
          <p className="mt-4 text-white/75 max-w-md">
            Розрахуємо вартість безкоштовно. Команда приїде з усім обладнанням — вам нічого готувати не потрібно.
          </p>
          <img
            src={cta1}
            alt="Прибиральниця миє підлогу на світлій кухні"
            className="mt-8 hidden lg:block h-64 w-full max-w-md object-cover rounded-2xl"
            loading="lazy"
          />
        </div>
        <div className="reveal">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
