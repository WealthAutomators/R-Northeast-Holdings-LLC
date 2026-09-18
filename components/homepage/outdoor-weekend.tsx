"use client";

import Image from "next/image";
import Link from "next/link";
import { outdoorWeekend } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function OutdoorWeekend() {
  const products = getProductsBySlugs(outdoorWeekend.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{outdoorWeekend.eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">{outdoorWeekend.title}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{outdoorWeekend.body}</p>
          <Link href={outdoorWeekend.href} className="mt-5 inline-block text-sm tracking-wide underline underline-offset-4">
            Shop outdoor
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-5">
          <div className="relative min-h-[280px] overflow-hidden bg-muted md:col-span-2">
            <Image
              src={outdoorWeekend.image}
              alt="Sophisticated outdoor living with stone, plants, and natural light"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <div className="grid grid-cols-2 gap-5 md:col-span-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
