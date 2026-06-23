import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useReveal(selector = ".reveal") {
  const root = useRef(null);

  useEffect(() => {
    const els = root.current.querySelectorAll(selector);
    const triggers = [];
    els.forEach((el, i) => {
      const tween = gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: (i % 3) * 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
      triggers.push(tween.scrollTrigger);
    });
    return () => triggers.forEach((t) => t && t.kill());
  }, [selector]);

  return root;
}
