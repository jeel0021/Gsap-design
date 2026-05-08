import React, { forwardRef } from "react";
import { cn } from "@/app/lib/cn";

const S1CustomeCursor = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "fixed left-0 top-0 w-[72px] h-[72px] rounded-full bg-[#e8ff73] z-[9999] pointer-events-none grid place-items-center will-change-transform",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "relative w-[22px] h-[22px]",
            "before:content-[''] before:absolute before:left-1/2 before:top-1/2 before:w-3 before:h-[2px] before:bg-[#111] before:rounded-full before:origin-left",
            "after:content-[''] after:absolute after:left-1/2 after:top-1/2 after:w-3 after:h-[2px] after:bg-[#111] after:rounded-full after:origin-left",
            "before:translate-x-[-4px] before:translate-y-[-1px] before:rotate-[45deg]",
            "after:translate-x-[-4px] after:translate-y-[1px] after:rotate-[-45deg]",
            "[.is-left_&]:before:translate-x-[4px] [.is-left_&]:before:translate-y-[-1px] [.is-left_&]:before:rotate-[135deg]",
            "[.is-left_&]:after:translate-x-[4px] [.is-left_&]:after:rotate-[-135deg]"
          )}
        />
      </div>
    );
  }
);

S1CustomeCursor.displayName = "S1CustomeCursor";

export default S1CustomeCursor;
