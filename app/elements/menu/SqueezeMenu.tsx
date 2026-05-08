"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type SqueezeMenuItem = {
  link: string;
  text: string;
  image: string;
  bgColor?: string;
};

type SqueezeMenuProps = {
  items?: SqueezeMenuItem[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  borderColor?: string;
  onNavigate?: () => void;
};

type MenuItemProps = SqueezeMenuItem & {
  index: number;
  textColor: string;
  borderColor: string;
  onHoverColor: (color: string) => void;
  onNavigate?: () => void;
};


function MenuItem({
  link,
  text,
  image,
  bgColor = "#15130f",
  index,
  textColor,
  borderColor,
  onHoverColor,
  onNavigate,
}: MenuItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    onHoverColor(bgColor);
    const q = gsap.utils.selector(itemRef);
    
    const tl = gsap.timeline();
    
    // Rotating Text (Staggered Characters)
    tl.to(q(".text-char"), {
      yPercent: -50,
      duration: 0.5,
      stagger: 0.02,
      ease: "power3.inOut",
    }, 0);

    // Image fade
    tl.to(imgRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: "power3.inOut",
    }, 0);
  };

  const handleMouseLeave = () => {
    const q = gsap.utils.selector(itemRef);
    const tl = gsap.timeline();
    
    // Reverse Rotating Text (Staggered Characters)
    tl.to(q(".text-char"), {
      yPercent: 0,
      duration: 0.5,
      stagger: 0.02,
      ease: "power3.inOut",
    }, 0);

    // Reverse Image fade
    tl.to(imgRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power3.inOut",
    }, 0);
  };

  return (
    <div
      ref={itemRef}
      className="relative flex-1 overflow-hidden border-t"
      style={{ borderColor: index === 0 ? "transparent" : borderColor }}
    >
      <a
        className={`group relative z-10 flex h-full items-center justify-between uppercase no-underline ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
        href={link}
        onClick={onNavigate}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ color: textColor }}
      >
        <div className="flex items-center">
          <span className="mr-3 self-start pt-6 font-mono text-sm tracking-[0.18em] opacity-80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex">
            {text.split("").map((char, i) => (
              <div key={i} className="relative h-[clamp(3.5rem,8vw,7.5rem)] overflow-hidden">
                <div className="text-char flex flex-col">
                  <span className="whitespace-nowrap text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-none tracking-[-0.04em]">
                    {char === " " ? "\u00A0" : char}
                  </span>
                  <span className="whitespace-nowrap text-[clamp(3.5rem,8vw,7.5rem)] font-normal leading-none tracking-[-0.04em]">
                    {char === " " ? "\u00A0" : char}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <span
          ref={imgRef}
          className="h-16 w-40 shrink-0 rounded-full bg-cover bg-center sm:h-20 sm:w-56"
          style={{ backgroundImage: `url("${image}")`, opacity: 0 }}
        />
      </a>
    </div>
  );
}

export function SqueezeMenu({
  items = [],
  textColor = "#f4efe6",
  bgColor = "#15130f",
  borderColor = "rgba(244, 239, 230, 0.55)",
  onNavigate,
}: SqueezeMenuProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  const setBgColor = (color: string) => {
    if (!bgRef.current) return;
    gsap.to(bgRef.current, { backgroundColor: color, duration: 0.45, ease: "power2.out" });
  };

  return (
    <div ref={bgRef} className="h-full w-full overflow-hidden" style={{ backgroundColor: bgColor }}>
      <nav className="mx-auto flex h-full max-w-6xl flex-col px-6 pb-24 pt-24 sm:px-10 lg:pb-28 lg:pt-28">
        {items.map((item, index) => (
          <MenuItem
            key={item.text}
            {...item}
            index={index}
            textColor={textColor}
            borderColor={borderColor}
            onHoverColor={setBgColor}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
    </div>
  );
}
