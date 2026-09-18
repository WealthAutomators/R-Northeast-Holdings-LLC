"use client";

import { motion } from "framer-motion";
import { brandIntroduction } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function BrandIntroduction() {
  return (
    <section className="border-b border-border bg-background py-20 md:py-28">
      <Container>
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{brandIntroduction.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            {brandIntroduction.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {brandIntroduction.body}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
