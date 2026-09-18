"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { seasonalEditorial } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function SeasonalEditorial() {
  return (
    <section className="bg-muted">
      <div className="grid min-h-[70vh] lg:grid-cols-2">
        <motion.div
          className="relative min-h-[52vh] lg:min-h-full"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src={seasonalEditorial.image}
            alt="Bright living room with seasonal light, art, and considered furnishings"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
        <div className="flex items-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <motion.div
            className="max-w-lg"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{seasonalEditorial.eyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] md:text-6xl">{seasonalEditorial.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">{seasonalEditorial.body}</p>
            <Button asChild size="lg" className="mt-8">
              <Link href={seasonalEditorial.ctaLink}>{seasonalEditorial.ctaText}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
