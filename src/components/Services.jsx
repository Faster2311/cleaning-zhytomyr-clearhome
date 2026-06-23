import useReveal from "../hooks/useReveal";
import { services, business } from "../data/content";
import svc1 from "../assets/img/svc1.webp";
import svc2 from "../assets/img/svc2.webp";
import svc3 from "../assets/img/svc3.webp";
import svc4 from "../assets/img/svc4.webp";
import svc5 from "../assets/img/svc5.webp";

const IMAGES = [svc4, svc1, svc5, svc3, svc2];
const ALTS = [
  "Прибиральниця миє підлогу шваброю у квартирі",
  "Прибирання кухонної мийки з посудом",
  "Мийка великих вікон офісної висотки",
  "Чищення дзеркала у ванній кімнаті",
  "Прибирання сантехніки у ванній",
];

export default function Services() {
  const root = useReveal();
  return (
    <section id="services" ref={root} className="container-px py-16 lg:py-24 bg-paper">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Послуги та ціни</h2>
        <p className="mt-3 text-ink/65">Фіксована вартість, без доплат на місці.</p>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={s.title} className="reveal overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow">
            <img src={IMAGES[i]} alt={ALTS[i]} className="h-44 w-full object-cover" loading="lazy" />
            <div className="p-5">
              <h3 className="font-bold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm text-ink/60">{s.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-extrabold text-secondary">{s.price}</span>
                <a href={business.viberHref} className="text-sm font-semibold text-primary hover:text-primary-dark">
                  Замовити →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
