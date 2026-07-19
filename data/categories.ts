import { Category } from "@/types";
import { products } from "./products";

function countFor(slug: string) {
  return products.filter((p) => p.categorySlug === slug).length;
}

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Smart gadgets, audio gear, and connected essentials for modern living.",
    productCount: countFor("electronics"),
  },
  {
    id: "2",
    slug: "home-kitchen",
    name: "Home & Kitchen",
    image: "/categories/home-kitchen.jpg",
    description: "Everyday appliances and practical upgrades for busy homes.",
    productCount: countFor("home-kitchen"),
  },
  {
    id: "3",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Soft essentials and tidy organizers for a refreshed routine.",
    productCount: countFor("bathroom"),
  },
  {
    id: "4",
    slug: "educational-toys",
    name: "Educational Toys",
    image: "/categories/educational-toys.jpg",
    description: "Hands-on play that blends creativity, learning, and discovery.",
    productCount: countFor("educational-toys"),
  },
  {
    id: "5",
    slug: "pet-supplies",
    name: "Pet",
    image: "/categories/pet-supplies.jpg",
    description: "Comfort, care, and smart storage for beloved pets.",
    productCount: countFor("pet-supplies"),
  },
  {
    id: "6",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Radiance-boosting skincare and hair care favorites.",
    productCount: countFor("beauty"),
  },
  {
    id: "7",
    slug: "sports-outdoors",
    name: "Sports",
    image: "/categories/sports-outdoors.jpg",
    description: "Portable fitness gear for movement at home or on the go.",
    productCount: countFor("sports-outdoors"),
  },
  {
    id: "8",
    slug: "office-supplies",
    name: "Office",
    image: "/categories/office-supplies.jpg",
    description: "Workspace upgrades that keep desks bright and productive.",
    productCount: countFor("office-supplies"),
  },
  {
    id: "9",
    slug: "fashion-accessories",
    name: "Fashion",
    image: "/categories/fashion-accessories.jpg",
    description: "Polished accessories for daily style and travel-ready looks.",
    productCount: countFor("fashion-accessories"),
  },
  {
    id: "10",
    slug: "baby-products",
    name: "Baby",
    image: "/categories/baby-products.jpg",
    description: "Thoughtful picks for comfort, care, and nursery routines.",
    productCount: countFor("baby-products"),
  },
  {
    id: "11",
    slug: "toys-games",
    name: "Toys & Games",
    image: "/categories/toys-games.jpg",
    description: "Family-friendly fun for afternoons, weekends, and rainy days.",
    productCount: countFor("toys-games"),
  },
  {
    id: "12",
    slug: "health-wellness",
    name: "Health",
    image: "/categories/health-wellness.jpg",
    description: "Recovery, relaxation, and wellness tools for everyday balance.",
    productCount: countFor("health-wellness"),
  },
  {
    id: "13",
    slug: "gaming",
    name: "Gaming",
    image: "/categories/gaming.jpg",
    description: "Immersive accessories and setup upgrades for every gamer.",
    productCount: countFor("gaming"),
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
