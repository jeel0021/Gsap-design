"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import S1CustomeCursor from "./elements/S1CustomeCursor";

gsap.registerPlugin(ScrollTrigger);

const scatteredImages = [
  { src: "/assets/fashion_editorial_1_1778136761667.png", top: "10%", left: "5%", width: "180px", height: "240px" },
  { src: "/assets/food_aesthetic_1_1778136780034.png", top: "15%", left: "65%", width: "220px", height: "180px" },
  { src: "/assets/architecture_minimal_1_1778136794910.png", top: "55%", left: "10%", width: "240px", height: "320px" },
  { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400", top: "5%", left: "35%", width: "200px", height: "280px" },
  { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=500", top: "45%", left: "75%", width: "300px", height: "400px" },
  { src: "https://images.unsplash.com/photo-1539109132382-381bb3f1c2b3?auto=format&fit=crop&q=80&w=300", top: "60%", left: "45%", width: "150px", height: "150px" },
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400", top: "35%", left: "2%", width: "120px", height: "160px" },
  { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=300", top: "2%", left: "85%", width: "160px", height: "200px" },
  { src: "https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=400", top: "70%", left: "20%", width: "220px", height: "260px" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400", top: "10%", left: "75%", width: "180px", height: "240px" },
];

export function Section01() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleTopRef = useRef<HTMLSpanElement>(null);
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);
  const featureCardRef = useRef<HTMLDivElement>(null);
  const featureImageRef = useRef<HTMLImageElement>(null);
  const featureCaptionRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const titleTop = titleTopRef.current;
    const leftWord = leftWordRef.current;
    const rightWord = rightWordRef.current;
    const featureCard = featureCardRef.current;
    const featureImage = featureImageRef.current;
    const featureCaption = featureCaptionRef.current;
    const cursor = cursorRef.current;

    if (!section || !leftWord || !rightWord || !featureCard || !featureImage || !featureCaption || !cursor) return;

    const ctx = gsap.context(() => {
      const GAP = 10; 
      const state = { w: 0, h: 0 };
      const images = section.querySelectorAll(".float-img");

      const applyLayout = () => {
        const targetRightX = state.w / 2 + GAP;
        const targetLeftX = -(state.w / 2 + GAP);
        
        gsap.set(featureCard, {
          width: state.w,
          height: state.h,
        });

        gsap.set(leftWord, {
          x: targetLeftX + 10, 
        });

        gsap.set(rightWord, { 
          x: targetRightX - 10,
        });
      };

      const handleMouseMove = (e: MouseEvent) => {
        const isLeft = e.clientX < window.innerWidth / 2;
        cursor.classList.toggle("is-left", isLeft);
        
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.6,
          ease: "power3.out"
        });
      };

      window.addEventListener("mousemove", handleMouseMove);

      const stage1W = window.innerWidth * 0.22;
      const stage1H = stage1W * (9 / 16);
      
      const stage2W = window.innerWidth * 0.65;
      const stage2H = stage2W * (9 / 16);

      gsap.set(featureCard, {
        width: 0,
        height: 0,
        opacity: 0,
        borderRadius: 0,
      });

      gsap.set(cursor, { scale: 0, xPercent: -50, yPercent: -50 });
      gsap.set(featureImage, { scale: 1.28, yPercent: 0 });
      gsap.set([leftWord, rightWord], { opacity: 1 });
      gsap.set(featureCaption, { opacity: 0 });
      applyLayout();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=250%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: applyLayout,
        },
      });

      tl
        .to(featureCard, { opacity: 1, duration: 0.1 }, 0.05)
        .to(state, {
          w: stage1W,
          h: stage1H,
          duration: 0.18,
          ease: "power1.inOut",
          onUpdate: applyLayout,
        }, 0.05)
        .to(state, {
          w: stage2W,
          h: stage2H,
          duration: 0.32,
          ease: "power2.inOut",
          onUpdate: applyLayout,
        }, 0.22)
        .to(state, {
          w: () => window.innerWidth,
          h: () => window.innerHeight,
          duration: 0.5,
          ease: "power2.inOut",
          onUpdate: applyLayout,
        }, 0.52)

        .to(featureImage, {
          scale: 1.12,
          yPercent: -3,
          duration: 0.42,
          ease: "power2.inOut",
        }, 0.18)
        .to(featureImage, {
          scale: 1.1,
          yPercent: -4,
          duration: 0.5,
          ease: "none",
        }, 0.52)

        .to(titleTop, { opacity: 0, duration: 0.16, ease: "none" }, 0)
        .to(images, { opacity: 0, duration: 0.18, ease: "none" }, 0)

        .to([leftWord, rightWord], {
          opacity: 0,
          duration: 0.1,
          ease: "none",
        }, 1.0)

        .to(featureCaption, {
          opacity: 1,
          duration: 0.18,
          ease: "none",
        }, 1.02)
        
        .to(cursor, {
          scale: 1,
          duration: 0.2,
          ease: "back.out(2)"
        }, 1.05);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#efeeec]"
    >
      <S1CustomeCursor ref={cursorRef} />

      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {scatteredImages.map((img, i) => (
          <img
            key={i}
            className="float-img absolute object-cover saturate-[0.95]"
            style={{ top: img.top, left: img.left, width: img.width, height: img.height, zIndex: 1 }}
            src={img.src}
            alt=""
          />
        ))}
      </div>

      <div className="relative z-[3] flex h-full w-full flex-col items-center pointer-events-none">
        
        <div className="absolute left-1/2 top-1/2 z-[5] -translate-x-1/2 -translate-y-[165%] text-center">
          <span
            ref={titleTopRef}
            className="block whitespace-nowrap text-[clamp(32px,4.8vw,76px)] leading-none tracking-[-0.07em] font-normal text-[#111]"
          >
            Real recommendations
          </span>
        </div>

        
        <div className="absolute inset-0 z-[5] flex items-center justify-center pointer-events-none">
          <div className="flex items-center justify-center gap-[20px]">
            <span
              ref={leftWordRef}
              className="whitespace-nowrap will-change-transform text-[clamp(56px,6vw,96px)] font-normal leading-none tracking-[-0.09em] text-[#111]"
            >
              by real
            </span>

            <span
              ref={rightWordRef}
              className="whitespace-nowrap will-change-transform text-[clamp(56px,6vw,96px)] font-normal leading-none tracking-[-0.09em] text-[#111]"
            >
              people
            </span>
          </div>
        </div>

        <div
          ref={featureCardRef}
          className="absolute left-1/2 top-1/2 z-[4] -translate-x-1/2 -translate-y-1/2 overflow-hidden will-change-[width,height,transform] opacity-0 w-0 h-0"
        >
          <img
            ref={featureImageRef}
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1920&h=1080"
            alt=""
            className="h-full w-full object-cover will-change-transform"
          />
        </div>

        <div
          ref={featureCaptionRef}
          className="absolute left-1/2 top-1/2 z-[6] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-white text-[clamp(24px,3vw,58px)] leading-none tracking-[-0.05em] pointer-events-none opacity-0"
        >
          Featuring curators from around the world
        </div>
      </div>

      <div className="absolute bottom-0 right-8 z-[2] hidden h-[94px] items-center gap-[18px] lg:flex">
        <span className="mr-[2px] font-mono text-[12px] uppercase tracking-[0.08em] text-[#111]/60">
          Scroll
        </span>
        <button className="relative flex h-[50px] w-[50px] cursor-pointer items-center justify-center rounded-[9px] bg-[#fbfbfa] shadow-[0_4px_12px_rgba(0,0,0,0.04)] transition-transform hover:scale-105 active:scale-95">
          <svg className="h-[22px] w-[22px] rotate-90" viewBox="0 0 24 24">
            <path d="M9 6l6 6-6 6" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
