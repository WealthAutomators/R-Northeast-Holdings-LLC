"use client";

import Image from "next/image";
import Link from "next/link";
import { everydayWork } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function EverydayWork() {
  const products = getProductsBySlugs(everydayWork.productSlugs);

  return (
    <section className="bg-[#3d4a5c] py-16 text-[#f7f3ec] md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
            <Image
              src={everydayWork.image}
              alt="Calm contemporary workspace with natural light"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#c9c2b6]">{everydayWork.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">{everydayWork.title}</h2>
            <p className="mt-5 leading-relaxed text-[#c9c2b6]">{everydayWork.body}</p>
            <Link href={everydayWork.href} className="mt-6 inline-block text-sm tracking-wide underline underline-offset-4">
              Shop everyday
            </Link>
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
