"use client";

import Link from "next/link";
import { homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const lead = products[0];
  const rest = products.slice(1, 7);

  if (!lead) return null;

  return (
    <section className="border-y border-border bg-card py-16 md:py-24">
      <Container>
        <div className="mb-12 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">Featured collection</p>
          <h2 className="mt-2 font-serif text-3xl md:text-5xl">Objects with a longer life.</h2>
          <p className="mt-4 text-muted-foreground">
            A cross-section of the shop — lighting, table, travel, and personal pieces chosen for material and use.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProductCard product={lead} />
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            {rest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button asChild variant="outline">
            <Link href="/shop">View the full shop</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
