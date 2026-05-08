"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

import { SqueezeMenu } from "@/app/elements/menu/SqueezeMenu";

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
};


export function SiteMenu({ open, onClose }: SiteMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const isInitialRender = useRef(true);
  const items = useMemo(
    () => [
      { link: "#", text: "Home", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=400", bgColor: "#15130f" },
      { link: "#mission", text: "Mission", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=400", bgColor: "#285f58" },
      { link: "#talent", text: "Talent", image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400", bgColor: "#9f3a2a" },
      { link: "#happenings", text: "Happenings", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400", bgColor: "#9b968b" },
      { link: "#join", text: "Join", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400", bgColor: "#6f5a26" },
    ],
    [],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (isInitialRender.current) {
      isInitialRender.current = false;
      gsap.set(root, { yPercent: -100, y: 0 });
      if (!open) return;
    }

    if (open) {
      gsap.set(root, { pointerEvents: "auto" });
      gsap.fromTo(root, { yPercent: -100, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, ease: "expo.inOut" });
      document.body.style.overflow = "hidden";
    } else {
      gsap.to(root, {
        yPercent: -100,
        y: 0,
        duration: 0.7,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(root, { pointerEvents: "none" });
        },
      });
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-[9000] overflow-hidden text-[#f4efe6] [transform:translateY(-100%)]"
      aria-hidden={!open}
    >
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-6 py-6 sm:px-10">
        <button className="text-sm font-medium" type="button" onClick={onClose}>
          Close
        </button>
        <a className="text-center text-3xl font-black uppercase leading-none tracking-[-0.05em]" href="#" onClick={onClose}>
          StageSignal
          <span className="mt-1 block text-[10px] font-normal tracking-[0.2em]">live rooms</span>
        </a>
        <a className="text-sm font-medium" href="#join" onClick={onClose}>
          Join us
        </a>
      </div>

      <SqueezeMenu items={items} onNavigate={onClose} />

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 px-6 py-6 text-sm sm:px-10">
        <span>English</span>
        <span className="hidden text-center md:block">
          Privacy - Cookies - Credits - Instagram - LinkedIn
        </span>
        <a href="#join" onClick={onClose}>
          Contacts
        </a>
      </div>
    </div>
  );
}
