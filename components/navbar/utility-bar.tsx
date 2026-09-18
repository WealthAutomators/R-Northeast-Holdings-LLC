"use client";

import { motion } from "framer-motion";
import { utilityBarMessage } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function UtilityBar({ compact }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        "overflow-hidden border-b border-border/70 bg-graphite text-primary-foreground transition-all duration-400",
        compact ? "max-h-0 border-b-0" : "max-h-10"
      )}
    >
      <motion.p
        className="px-4 py-2 text-center text-[11px] tracking-[0.16em] text-[#f7f3ec]"
        initial={{ opacity: 0 }}
        animate={{ opacity: compact ? 0 : 1 }}
        transition={{ duration: 0.35 }}
      >
        {utilityBarMessage}
      </motion.p>
    </div>
  );
}
