"use client";

import { useInView } from "../hooks/use-in-view";
import { cn } from "../lib/utils";

export default function TransitionWrapper({ children, className, delay = 0 }) {
  const ref = useInView({ once: true, margin: "0px 0px -10% 0px" });

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={cn(
        "opacity-0 data-[visible=true]:opacity-100 data-[visible=true]:animate-in data-[visible=true]:fade-in-25 data-[visible=true]:slide-in-from-bottom-2 duration-700",
        className
      )}
      data-visible="false"
    >
      {children}
    </div>
  );
}
