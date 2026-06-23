import useReveal from "../hooks/useReveal";
import { portfolio } from "../data/content";
import pf1 from "../assets/img/pf1.webp";
import pf2 from "../assets/img/pf2.webp";
import pf3 from "../assets/img/pf3.webp";
import pf4 from "../assets/img/pf4.webp";
import pf5 from "../assets/img/pf5.webp";
import pf6 from "../assets/img/pf6.webp";

const IMAGES = [pf4, pf2, pf3, pf5, pf1, pf6];
const ALTS = [
  "Чиста квартира після прибирання після ремонту",
  "Кухонна шафа з посудом, прибрана й охайна",
  "Прибрана кімната — підлога чиста, сміття зібрано",
  "Складені охайно рушники після прибирання",
  "Сучасна чиста ванна кімната",
  "Охайно розкладені засоби для прибирання",
];

export default function Portfolio() {
  const root = useReveal();
  return (
    <section id="portfolio" ref={root} className="container-px py-16 lg:py-24 bg-paper">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Наші роботи</h2>
        <p className="mt-3 text-ink/65">Реальні результати прибирання у Житомирі.</p>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {portfolio.map((p, i) => (
          <figure key={p.caption} className="reveal overflow-hidden rounded-2xl bg-white">
            <img src={IMAGES[i]} alt={ALTS[i]} className="h-52 w-full object-cover" loading="lazy" />
            <figcaption className="p-4 text-sm text-ink/70">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
