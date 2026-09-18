"use client";

import Image from "next/image";
import Link from "next/link";
import { homeGather } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function HomeGather() {
  const products = getProductsBySlugs(homeGather.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{homeGather.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">{homeGather.title}</h2>
            <p className="mt-5 max-w-md text-muted-foreground leading-relaxed">{homeGather.body}</p>
            <Link href={homeGather.href} className="mt-6 inline-block text-sm tracking-wide underline underline-offset-4">
              Shop kitchen & dining
            </Link>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-muted">
            <Image
              src={homeGather.image}
              alt="Warm contemporary kitchen with wood, stone, and natural light"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
