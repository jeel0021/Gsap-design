"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    if (window.matchMedia("(pointer: coarse)").matches) {
      gsap.set([dot, ring], { display: "none" });
      return;
    }

    const dotX = gsap.quickTo(dot, "x", { duration: 0.16, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.16, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.48, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.48, ease: "power3.out" });

    const move = (event: MouseEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const enterInteractive = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      const labelText = target.dataset.cursor || "";
      label.textContent = labelText;
      gsap.to(ring, {
        width: labelText ? 76 : 54,
        height: labelText ? 76 : 54,
        borderColor: "rgba(244, 239, 230, 0.9)",
        backgroundColor: labelText ? "rgba(21, 19, 15, 0.72)" : "rgba(244, 239, 230, 0.08)",
        duration: 0.28,
        ease: "power3.out",
      });
      gsap.to(label, { opacity: labelText ? 1 : 0, scale: 1, duration: 0.2 });
      gsap.to(dot, { scale: 0.45, duration: 0.2 });
    };

    const leaveInteractive = () => {
      gsap.to(ring, {
        width: 34,
        height: 34,
        borderColor: "rgba(21, 19, 15, 0.55)",
        backgroundColor: "rgba(244, 239, 230, 0)",
        duration: 0.32,
        ease: "power3.out",
      });
      gsap.to(label, { opacity: 0, scale: 0.9, duration: 0.18 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    const interactive = Array.from(
      document.querySelectorAll<HTMLElement>("a, button, [data-cursor]"),
    );

    window.addEventListener("mousemove", move);
    interactive.forEach((item) => {
      item.addEventListener("mouseenter", enterInteractive);
      item.addEventListener("mouseleave", leaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      interactive.forEach((item) => {
        item.removeEventListener("mouseenter", enterInteractive);
        item.removeEventListener("mouseleave", leaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9472c] mix-blend-difference"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9997] grid size-[34px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#15130f]/55 text-[#f4efe6] mix-blend-difference backdrop-blur-[1px]"
        aria-hidden="true"
      >
        <span ref={labelRef} className="text-[10px] font-black uppercase tracking-[0.16em] opacity-0">
          Play
        </span>
      </div>
    </>
  );
}
