"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { northeastEdit } from "@/data/homepage";
import { getProductsBySlugs, getEffectivePrice } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function NortheastEdit() {
  const products = getProductsBySlugs(northeastEdit.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="relative min-h-[480px] overflow-hidden bg-muted lg:col-span-7"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src={northeastEdit.image}
              alt="Editorial interior with wood, stone, and considered objects"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </motion.div>
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{northeastEdit.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">{northeastEdit.title}</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{northeastEdit.body}</p>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className="flex items-center gap-4 py-4 transition-colors hover:bg-muted/60">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-muted">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{product.category}</p>
                      <p className="mt-0.5 truncate text-sm font-medium">{product.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{formatPrice(getEffectivePrice(product))}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 w-fit">
              <Link href={northeastEdit.ctaLink}>{northeastEdit.ctaText}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
