"use client";

import { useEffect, useState } from "react";
import { UtilityBar } from "@/components/navbar/utility-bar";
import { Navbar } from "@/components/navbar/navbar";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={cn("sticky top-0 z-50 bg-ivory/95 backdrop-blur-md transition-shadow duration-300", scrolled && "shadow-[0_1px_0_0_var(--border)]")}>
      <UtilityBar compact={scrolled} />
      <Navbar compact={scrolled} />
    </div>
  );
}
