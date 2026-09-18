import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 border-y border-border py-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">{promotionalBanner.title}</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">{promotionalBanner.description}</p>
          </div>
          <Button asChild size="lg">
            <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
