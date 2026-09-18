import { Feature, HeroSlide, PromoBanner } from "@/types";

export const utilityBarMessage =
  "Complimentary shipping on orders over $75 · Thoughtfully packed from W Warwick, PA";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Made for Rooms Worth Living In",
    description:
      "A considered edit of modern everyday goods — useful, well-made, and chosen for the way life actually unfolds at home.",
    ctaText: "Shop the Edit",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Home",
    secondaryCtaLink: "/categories/home",
  },
];

export const brandIntroduction = {
  eyebrow: "R Northeast Holdings LLC",
  title: "A quieter kind of retail.",
  body: "We select objects that earn their place: stoneware for the table, cotton for the bed, leather for the pocket, and tools that make ordinary days feel more deliberate. No noise. No excess. Just goods with a point of view.",
};

export const northeastCollections = [
  {
    slug: "home",
    name: "At Home",
    description: "Lighting, textiles, and objects for lived-in rooms.",
    image: "/lifestyle/collection-at-home.jpg",
    href: "/categories/home",
  },
  {
    slug: "kitchen-dining",
    name: "Gather",
    description: "Tableware and serving pieces for unhurried meals.",
    image: "/lifestyle/collection-gather.jpg",
    href: "/categories/kitchen-dining",
  },
  {
    slug: "everyday",
    name: "Everyday",
    description: "Desk tools and daily objects with lasting utility.",
    image: "/lifestyle/collection-everyday.jpg",
    href: "/categories/everyday",
  },
  {
    slug: "travel",
    name: "Away",
    description: "Carry pieces for weekends and well-planned trips.",
    image: "/lifestyle/collection-away.jpg",
    href: "/categories/travel",
  },
  {
    slug: "outdoor",
    name: "Outdoor",
    description: "Patio living and day-trip essentials, kept refined.",
    image: "/lifestyle/collection-outdoor.jpg",
    href: "/categories/outdoor",
  },
  {
    slug: "personal",
    name: "Personal",
    description: "Apparel, grooming, and accessories for daily life.",
    image: "/lifestyle/collection-personal.jpg",
    href: "/categories/personal",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Considered Shipping",
    description: "Free shipping on orders over $75. Packed with care, delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Thirty-Day Returns",
    description: "If a piece isn't right, send it back unused within 30 days.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Thoughtful Support",
    description: "Our team is available Monday through Friday to help with orders and questions.",
  },
  {
    id: "5",
    icon: "star",
    title: "Edited Quality",
    description: "Every product is selected for material, utility, and how it lives in a real home.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "bath-towel-set",
  "hearth-throw-blanket",
  "linen-bedding-set",
  "canvas-weekender-bag",
  "everyday-ceramic-mug",
  "saddle-leather-belt",
] as const;

export const homepageBestsellerSlugs = [
  "linen-bedding-set",
  "canvas-weekender-bag",
  "standing-desk-lamp",
  "everyday-ceramic-mug",
  "leather-wallet",
  "bath-towel-set",
  "yoga-mat",
  "curated-gift-box",
] as const;

export const homepageFeaturedSlugs = [
  "tripod-floor-lamp",
  "linen-bedding-set",
  "hammered-copper-kettle",
  "canvas-weekender-bag",
  "celadon-studio-vase",
  "resin-fountain-pen",
  "merino-crew-sweater",
  "walnut-chess-set",
] as const;

export const homepageNewArrivalSlugs = [
  "tripod-floor-lamp",
  "linen-bound-notebook",
  "glass-reed-diffuser",
  "celadon-studio-vase",
  "heritage-coffee-mill",
  "analog-wristwatch",
] as const;

export const northeastEdit = {
  eyebrow: "The Northeast Edit",
  title: "Pieces that hold a season.",
  body: "A knit throw for late light, stoneware for the table, a weekender by the door. This is the assortment we return to — useful, warm, and unshowy.",
  image: "/lifestyle/northeast-edit.jpg",
  ctaText: "Shop the Edit",
  ctaLink: "/shop",
  productSlugs: ["hearth-throw-blanket", "celadon-studio-vase", "everyday-ceramic-mug"] as const,
};

export const homeGather = {
  eyebrow: "Home + Gather",
  title: "The table, set with intention.",
  body: "Kitchen tools and serving pieces chosen for weeknights and longer dinners alike — copper, stoneware, linen, and wood.",
  image: "/lifestyle/home-gather.jpg",
  href: "/categories/kitchen-dining",
  productSlugs: [
    "hammered-copper-kettle",
    "stem-wine-glasses",
    "walnut-cutting-board",
    "porcelain-teapot",
    "oak-serving-tray",
    "heritage-salt-peppers",
  ] as const,
};

export const everydayWork = {
  eyebrow: "Everyday + Work",
  title: "A desk that stays calm.",
  body: "Planners, pens, and lighting for work that happens at home — without looking like an office catalog.",
  image: "/lifestyle/everyday-work.jpg",
  href: "/categories/everyday",
  productSlugs: [
    "standing-desk-lamp",
    "linen-bound-notebook",
    "resin-fountain-pen",
    "cloth-weekly-planner",
    "aluminum-laptop-stand",
    "analog-alarm-clock",
  ] as const,
};

export const outdoorWeekend = {
  eyebrow: "Outdoor + Weekend",
  title: "Leave the house well equipped.",
  body: "A bottle, a weekender, a tumbler for the drive. Outdoor living here means patios, day trips, and easy carry — not a gear closet.",
  image: "/lifestyle/outdoor-weekend.jpg",
  href: "/categories/outdoor",
  productSlugs: [
    "canvas-weekender-bag",
    "insulated-field-bottle",
    "insulated-travel-tumbler",
    "brass-luggage-tag",
  ] as const,
};

export const seasonalEditorial = {
  eyebrow: "A longer season",
  title: "Light that changes. Rooms that don't need to.",
  body: "Warm ivory, forest, and clay — a palette that holds winter evenings and summer mornings without asking the house to start over.",
  image: "/lifestyle/seasonal.jpg",
  ctaText: "Browse Home",
  ctaLink: "/categories/home",
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "A quieter way to shop.",
  description: "Explore the full edit — home, table, travel, and personal goods selected to last.",
  buttonText: "Shop All",
  buttonLink: "/shop",
  image: "/banners/promo-1.jpg",
};

export const aboutSection = {
  title: "Selected, not accumulated.",
  description:
    "R Northeast Holdings LLC is a contemporary lifestyle shop based in W Warwick, Pennsylvania. We look for objects with honest materials, practical beauty, and a sense of ease — the kind of goods that belong in a well-lived house.",
  checklist: [
    "Edited assortment across home, table, work, and travel",
    "Materials chosen for daily use, not display cases",
    "Packed with care from W Warwick, PA",
    "A support team that answers like a shop, not a call center",
  ],
  buttonText: "Our Story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured Collection",
  description: "A cross-section of the shop: lighting, table, travel, and personal pieces with presence.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Personal", slug: "personal" },
  { label: "Travel", slug: "travel" },
];

export const newsletter = {
  title: "The seasonal note",
  description: "New arrivals, considered edits, and the occasional offering — no clutter in your inbox.",
  placeholder: "Your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
