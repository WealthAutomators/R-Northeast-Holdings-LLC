import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-muted md:aspect-[4/3]">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our Story">
            <p>
              R Northeast Holdings LLC is a contemporary lifestyle shop based at 1001 Julian Dr in W Warwick,
              Pennsylvania. We gather modern everyday goods — for the table, the desk, the weekend, and the
              rooms in between — with a preference for honest materials and lasting use.
            </p>
            <p className="mt-4">
              The shop is not a holding company in the financial sense. It is a carefully edited retail
              destination: useful objects, quiet design, and a Northeast sense of season without costume or
              cliché. We look for pieces that belong in a well-lived house.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Thoughtful selection", desc: "An edited assortment across home, table, work, travel, and personal goods." },
            { title: "Quality first", desc: "Materials and construction chosen for daily use, not novelty." },
            { title: "Modern utility", desc: "Objects that earn their place — practical, comfortable, and well designed." },
            { title: "Everyday living", desc: "Packed from W Warwick, PA, with support that answers like a shop." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What Our Customers Say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the Edit</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
