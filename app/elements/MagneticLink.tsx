"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";

interface MagneticLinkProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  strength?: number;
}

export function MagneticLink({ children, className, href, strength = 0.35 }: MagneticLinkProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const x = (clientX - (left + width / 2)) * strength;
    const y = (clientY - (top + height / 2)) * strength;
    gsap.to(ref.current, { x, y, duration: 0.6, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <a href={href} className={className}>
        {children}
      </a>
    </div>
  );
}
