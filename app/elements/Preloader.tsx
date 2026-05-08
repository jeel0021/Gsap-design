"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const root = rootRef.current;
    const counter = counterRef.current;
    if (!root || !counter) return;

    const loader = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.set("[data-loader-panel]", { yPercent: 100 });
      gsap.set(titleRef.current, { opacity: 0, y: 28 });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          setHidden(true);
          window.dispatchEvent(new CustomEvent("page:ready"));
        },
      });

      tl.to("[data-loader-panel]", {
        yPercent: 0,
        duration: 0.72,
        stagger: 0.08,
      })
        .to(
          loader,
          {
            value: 100,
            duration: 1.4,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.round(loader.value)).padStart(3, "0");
            },
          },
          0.2,
        )
        .to(lineRef.current, { scaleX: 1, duration: 1.25, ease: "power2.inOut" }, 0.28)
        .to(titleRef.current, { opacity: 1, y: 0, duration: 0.75 }, 0.72)
        .to("[data-loader-spotlight]", {
          rotate: 8,
          xPercent: 16,
          duration: 1,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        }, 0.3)
        .add(() => {
          const sourceWords = titleRef.current?.querySelectorAll("[data-word]");
          const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
          const targetWords = heroTitle?.querySelectorAll("[data-word]");
          
          if (!sourceWords || !targetWords || sourceWords.length !== targetWords.length) {
            window.dispatchEvent(new CustomEvent("page:ready"));
            return;
          }

          const heroStyle = window.getComputedStyle(heroTitle!);
          
          // Create Gooey Wrapper
          const gooeyWrapper = document.createElement("div");
          gooeyWrapper.style.cssText = "position:fixed;inset:0;z-index:10000;pointer-events:none;filter:url(#gooey-text);";
          document.body.appendChild(gooeyWrapper);

          const morphTl = gsap.timeline({
            onComplete: () => {
              gsap.to(heroTitle, { opacity: 1, duration: 0.1 });
              gooeyWrapper.remove();
              window.dispatchEvent(new CustomEvent("page:ready"));
            },
          });

          sourceWords.forEach((wordEl, i) => {
            const sourceBox = wordEl.getBoundingClientRect();
            const targetBox = targetWords[i].getBoundingClientRect();
            
            const sClone = wordEl.cloneNode(true) as HTMLElement;
            const tClone = wordEl.cloneNode(true) as HTMLElement;
            
            gooeyWrapper.appendChild(sClone);
            gooeyWrapper.appendChild(tClone);

            gsap.set(sClone, {
              position: "absolute",
              left: sourceBox.left,
              top: sourceBox.top,
              width: sourceBox.width,
              margin: 0,
              color: "#f4efe6",
              fontSize: heroStyle.fontSize,
              lineHeight: heroStyle.lineHeight,
              fontFamily: heroStyle.fontFamily,
              fontWeight: heroStyle.fontWeight,
              filter: "blur(0px)",
            });

            gsap.set(tClone, {
              position: "absolute",
              left: targetBox.left,
              top: targetBox.top,
              width: targetBox.width,
              margin: 0,
              color: "#15130f",
              fontSize: heroStyle.fontSize,
              lineHeight: heroStyle.lineHeight,
              fontFamily: heroStyle.fontFamily,
              fontWeight: heroStyle.fontWeight,
              opacity: 0,
              filter: "blur(20px)",
            });

            // Individual Word Morph
            const delay = i * 0.1;
            morphTl.to(sClone, {
              left: targetBox.left,
              top: targetBox.top,
              width: targetBox.width,
              color: "#15130f",
              filter: "blur(12px)",
              opacity: 0,
              duration: 1.4,
              ease: "expo.inOut",
            }, delay);

            morphTl.to(tClone, {
              opacity: 1,
              filter: "blur(0px)",
              duration: 1.4,
              ease: "expo.inOut",
              onComplete: () => {
                gsap.set(targetWords[i], { opacity: 1 });
                tClone.remove();
                sClone.remove();
              }
            }, delay);
          });

          gsap.set(titleRef.current, { opacity: 0 });
          gsap.set(targetWords, { opacity: 0 });
          gsap.set(heroTitle, { opacity: 1 }); 
        }, 2.18)
        .to(lineRef.current, { opacity: 0, duration: 0.35, ease: "power2.in" }, 2.12)
        .to("[data-loader-panel]", {
          yPercent: -100,
          duration: 1.18,
          stagger: 0.06,
          ease: "expo.inOut",
        }, 2.32)
        .to("[data-loader-shell]", { opacity: 0, duration: 0.35, ease: "power2.in" }, 2.86)
        .to(root, { opacity: 0, duration: 0.4 }, 3.5);
    }, root);

    return () => ctx.revert();
  }, []);

  if (hidden) return null;

  return (
    <>
    <div ref={rootRef} className="fixed inset-0 z-[9999] overflow-hidden bg-[#15130f] text-[#f4efe6]">
      <div className="absolute inset-0 grid grid-cols-4">
        {["#15130f", "#c9472c", "#285f58", "#d69a2d"].map((color, index) => (
          <div key={color} data-loader-panel className="h-full" style={{ backgroundColor: color, opacity: index === 0 ? 1 : 0.92 }} />
        ))}
      </div>

      <div data-loader-spotlight className="absolute left-1/2 top-[-15%] h-[130%] w-32 -translate-x-1/2 rotate-[-8deg] bg-[#f4efe6]/12 blur-xl" />
      <div className="absolute inset-5 border border-[#f4efe6]/18" />
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-[#f4efe6]/70">
          <span>StageSignal</span>
          <span>
            <span ref={counterRef}>000</span>%
          </span>
        </div>

        <div className="mx-auto w-full max-w-5xl text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-[#f4efe6]/60">Loading the room</p>
          <h1 ref={titleRef} className="text-[clamp(3.5rem,12vw,11rem)] font-black leading-[0.78]">
            {"The stage for rare creative energy.".split(" ").map((word, i) => (
              <span key={i} data-word className="inline-block mr-[0.2em]">{word}</span>
            ))}
          </h1>
          <div ref={lineRef} className="mx-auto mt-8 h-px max-w-2xl bg-[#f4efe6]" />
        </div>

        <div data-loader-shell className="flex items-end justify-between gap-6 text-xs uppercase tracking-[0.18em] text-[#f4efe6]/62">
          <span>Auditions / reels / rooms</span>
          <span className="hidden sm:inline">Awwwards-style intro practice</span>
        </div>
      </div>
    </div>
    
    <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
      <defs>
        <filter id="gooey-text">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
            result="gooey"
          />
          <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
        </filter>
      </defs>
    </svg>
    </>
  );
}
