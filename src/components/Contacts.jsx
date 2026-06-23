import useReveal from "../hooks/useReveal";
import { business } from "../data/content";

export default function Contacts() {
  const root = useReveal();
  return (
    <section id="contacts" ref={root} className="container-px py-16 lg:py-24 bg-white">
      <div className="reveal max-w-2xl">
        <h2 className="text-2xl lg:text-4xl font-extrabold text-ink">Контакти</h2>
      </div>
      <div className="mt-10 grid lg:grid-cols-2 gap-8">
        <div className="reveal space-y-5">
          <div>
            <div className="text-sm font-semibold text-ink/45">Адреса</div>
            <div className="text-lg text-ink">{business.address}</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-ink/45">Телефон</div>
            <a href={business.phoneHref} className="text-lg text-secondary font-semibold">{business.phone}</a>
          </div>
          <div>
            <div className="text-sm font-semibold text-ink/45">Месенджери</div>
            <div className="flex gap-3 mt-1">
              <a href={business.viberHref} className="rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-secondary min-h-[44px] flex items-center">Viber</a>
              <a href={business.telegramHref} className="rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-secondary min-h-[44px] flex items-center">Telegram</a>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-ink/45">Соцмережі</div>
            <a href={business.instagram} className="text-secondary font-semibold">Instagram</a>
          </div>
        </div>
        <div className="reveal rounded-2xl overflow-hidden h-72 lg:h-auto">
          <iframe
            title="Карта — ClearHome Житомир"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Житомир,+вул.+Перемоги+44&output=embed"
          />
        </div>
      </div>
    </section>
  );
}
