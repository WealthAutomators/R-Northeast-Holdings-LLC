import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandIntroduction } from "@/components/homepage/brand-introduction";
import { NortheastCollections } from "@/components/homepage/northeast-collections";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { NortheastEdit } from "@/components/homepage/northeast-edit";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { HomeGather } from "@/components/homepage/home-gather";
import { EverydayWork } from "@/components/homepage/everyday-work";
import { OutdoorWeekend } from "@/components/homepage/outdoor-weekend";
import { BestSellers } from "@/components/homepage/best-sellers";
import { SeasonalEditorial } from "@/components/homepage/seasonal-editorial";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandIntroduction />
      <NortheastCollections />
      <FeaturedCollection />
      <NortheastEdit />
      <NewArrivals />
      <HomeGather />
      <EverydayWork />
      <OutdoorWeekend />
      <BestSellers />
      <SeasonalEditorial />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
    </>
  );
}
