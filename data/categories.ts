import { Category } from "@/types";
import { products } from "./products";

const count = (slug: string) => products.filter((item) => item.categorySlug === slug).length;

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, and objects for rooms you actually live in.",
    productCount: count("home"),
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen & Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tableware, brewing tools, and pieces made for gathering.",
    productCount: count("kitchen-dining"),
  },
  {
    id: "3",
    slug: "everyday",
    name: "Everyday",
    image: "/categories/everyday.jpg",
    description: "Workspace tools and daily essentials with lasting utility.",
    productCount: count("everyday"),
  },
  {
    id: "4",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Carry pieces and compact goods for weekends away.",
    productCount: count("travel"),
  },
  {
    id: "5",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Refined pieces for patios, day trips, and open-air living.",
    productCount: count("outdoor"),
  },
  {
    id: "6",
    slug: "personal",
    name: "Personal",
    image: "/categories/personal.jpg",
    description: "Apparel, accessories, and grooming for considered daily life.",
    productCount: count("personal"),
  },
  {
    id: "7",
    slug: "wellness",
    name: "Wellness",
    image: "/categories/wellness.jpg",
    description: "Quiet movement, recovery, and at-home ritual.",
    productCount: count("wellness"),
  },
  {
    id: "8",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Objects worth giving — useful, beautiful, and ready to wrap.",
    productCount: count("gifts"),
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
