import { useEffect, useRef } from "react";
import gsap from "gsap";
import heroImg from "../assets/img/hero.webp";
import { business } from "../data/content";

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(root.current.querySelector(".hero-eyebrow"), { y: 16, opacity: 0, duration: 0.5 })
      .from(root.current.querySelector(".hero-title"), { y: 26, opacity: 0, duration: 0.7 }, "-=0.25")
      .from(root.current.querySelector(".hero-sub"), { y: 18, opacity: 0, duration: 0.6 }, "-=0.4")
      .from(root.current.querySelectorAll(".hero-cta"), { y: 14, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.35")
      .from(root.current.querySelector(".hero-img"), { scale: 1.08, opacity: 0, duration: 0.9 }, "-=0.6");
  }, []);

  return (
    <section id="hero" ref={root} className="relative pt-28 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-paper">
      <div className="container-px grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <span className="hero-eyebrow inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-secondary">
            {business.promo}
          </span>
          <h1 className="hero-title mt-5 text-3xl lg:text-5xl font-extrabold leading-[1.12] text-ink">
            Прибирання, після якого хочеться дихати вільніше
          </h1>
          <p className="hero-sub mt-5 text-base lg:text-lg text-ink/70 max-w-xl">
            Квартири, офіси, прибирання після ремонту, мийка вікон і хімчистка меблів у Житомирі.
            Приїжджаємо з власним обладнанням — вам нічого готувати не потрібно.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={business.viberHref}
              className="hero-cta inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white min-h-[44px] hover:bg-primary-dark transition-colors"
            >
              Замовити прибирання
            </a>
            <a
              href={business.phoneHref}
              className="hero-cta inline-flex items-center justify-center rounded-full border-2 border-secondary px-7 py-3.5 text-base font-semibold text-secondary min-h-[44px] hover:bg-secondary hover:text-white transition-colors"
            >
              {business.phone}
            </a>
          </div>
        </div>

        <div className="hero-img relative">
          <img
            src={heroImg}
            alt="Прибирання квартири — клінінгова команда ClearHome миє підлогу на світлій кухні"
            className="w-full h-[280px] lg:h-[420px] object-cover rounded-3xl shadow-xl"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
