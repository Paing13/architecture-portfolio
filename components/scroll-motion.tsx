"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const media = gsap.utils.toArray<HTMLElement>(".scroll-parallax");
    const context = gsap.context(() => {
      media.forEach((element) => {
        gsap.fromTo(element, { yPercent: -5, scale: 1.08 }, {
          yPercent: 5,
          scale: 1.02,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    return () => context.revert();
  }, [pathname]);

  return null;
}
