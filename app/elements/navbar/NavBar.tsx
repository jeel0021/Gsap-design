"use client";

import { cn } from "@/app/lib/cn";

export function NavBar() {
  return (
    <nav 
      className={cn(
        "fixed bottom-0 left-0 z-[9999] grid h-[94px] w-full grid-cols-1 items-stretch overflow-hidden bg-transparent lg:grid-cols-3"
      )}
      aria-label="Bottom navigation"
    >
      <div className="relative hidden h-full items-center justify-start pl-6 font-mono text-[12px] uppercase tracking-[0.08em] text-[#1d1d1d] lg:flex">
        Currently in beta
      </div>

      
      <div className="relative flex h-full items-center justify-center p-4 lg:p-0">
        <div className="grid h-[62px] w-full max-w-[632px] grid-cols-[1fr_auto_auto] items-center gap-4 rounded-[12px] border border-white/20 bg-[#fbfbfa]/90 pl-5 pr-2 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-[12px]">
          <a href="#" className="text-[34px] font-[800] leading-none tracking-[-0.08em] text-[#202020] no-underline">
            Telescope
          </a>
          <a href="#" className="flex h-[62px] items-center justify-center font-mono text-[12px] uppercase tracking-[0.08em] text-[#151515] no-underline">
            Login
          </a>
          <a href="#" className="flex h-[46px] items-center justify-center rounded-[12px] bg-[#ddff62] px-6 font-mono text-[12px] uppercase tracking-[0.08em] text-[#151515] no-underline">            Sign Up
          </a>
        </div>
      </div>

    
    </nav>
  );
}
