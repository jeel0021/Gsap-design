"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PageMotion({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-section]").forEach((section) => {
        gsap.from(section.querySelectorAll("[data-reveal]"), {
          y: 54,
          opacity: 0,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((item) => {
        const depth = Number(item.dataset.parallax || 80);
        gsap.to(item, {
          y: -depth,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

      const runIntro = () => {
        const tl = gsap.timeline();
        
        // 1. Reveal blocks (Badge, buttons, image)
        tl.from("[data-load]", {
          opacity: 0,
          y: 32,
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
        });

        // 2. Reveal words in description one by one
        tl.from(".word-reveal span", {
          opacity: 0,
          y: 18,
          duration: 0.8,
          stagger: 0.015,
          ease: "power2.out",
        }, "-=0.6"); // Start slightly before the blocks finish
      };

      window.addEventListener("page:ready", runIntro, { once: true });

      gsap.to("[data-drift]", {
        y: -18,
        rotate: 1.8,
        duration: 3.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
      });

      return () => {
        window.removeEventListener("page:ready", runIntro);
      };
    }, pageRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen overflow-hidden bg-[#f4efe6] text-[#15130f]">
      {children}
    </div>
  );
}
