import { Feature, PromoBanner } from "@/types";

export const magazineHero = {
  feature: {
    id: "feature",
    image: "/hero/magazine-feature.jpg",
    headline: "Everything You Need.\nOne Trusted Marketplace.",
    description: "Discover curated tech, home upgrades, fashion, and everyday essentials in one bold shopping destination.",
    ctaText: "Shop Collection",
    ctaLink: "/shop",
  },
  panels: [
    {
      id: "home-refresh",
      image: "/hero/panel-home.jpg",
      headline: "Home Refresh",
      description: "Elevate every room",
      ctaText: "Shop Home",
      ctaLink: "/categories/home-kitchen",
    },
    {
      id: "tech-essentials",
      image: "/hero/panel-tech.jpg",
      headline: "Tech Essentials",
      description: "Smarter daily gear",
      ctaText: "Shop Tech",
      ctaLink: "/categories/electronics",
    },
    {
      id: "summer-savings",
      image: "/hero/panel-deals.jpg",
      headline: "Summer Savings",
      description: "Limited-time deals",
      ctaText: "Shop Deals",
      ctaLink: "/shop?sale=true",
    },
    {
      id: "workspace-upgrades",
      image: "/hero/panel-workspace.jpg",
      headline: "Workspace Upgrades",
      description: "Desk-ready finds",
      ctaText: "Shop Office",
      ctaLink: "/categories/office-supplies",
    },
  ],
};

export const featuredDepartments = [
  {
    id: "electronics",
    name: "Electronics",
    href: "/categories/electronics",
    image: "/categories/electronics.jpg",
  },
  {
    id: "home",
    name: "Home",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    href: "/categories/home-kitchen",
    image: "/banners/kitchen-dept.jpg",
  },
  {
    id: "gaming",
    name: "Gaming",
    href: "/categories/gaming",
    image: "/categories/gaming.jpg",
  },
  {
    id: "fashion",
    name: "Fashion",
    href: "/categories/fashion-accessories",
    image: "/categories/fashion-accessories.jpg",
  },
  {
    id: "sports",
    name: "Sports",
    href: "/categories/sports-outdoors",
    image: "/categories/sports-outdoors.jpg",
  },
];

export const editorialGuide = {
  title: "Expert Picks For Every Lifestyle.",
  description:
    "From first apartments to family homes and creative studios, our buying editors map out the gear, home upgrades, and lifestyle essentials worth adding to your cart — with clear guidance on what to buy, why it matters, and how to build a collection that lasts.",
  ctaText: "Read More",
  ctaLink: "/about",
  image: "/banners/editorial.jpg",
};

export const brandSpotlight = [
  {
    id: "1",
    name: "NovaPulse Audio",
    description: "Immersive sound systems and everyday listening essentials engineered for clarity.",
    image: "/brands/novapulse.jpg",
    href: "/categories/electronics",
  },
  {
    id: "2",
    name: "Harbor & Hearth",
    description: "Thoughtful home and kitchen pieces designed for modern living spaces.",
    image: "/brands/harbor-hearth.jpg",
    href: "/categories/home-kitchen",
  },
  {
    id: "3",
    name: "AetherGlow Beauty",
    description: "Clean formulas and polished routines for radiant everyday skin and hair.",
    image: "/brands/aetherglow.jpg",
    href: "/categories/beauty",
  },
  {
    id: "4",
    name: "PhantomX Gaming",
    description: "Competitive peripherals and setup upgrades built for long sessions.",
    image: "/brands/phantomx.jpg",
    href: "/categories/gaming",
  },
  {
    id: "5",
    name: "Trailform Athletics",
    description: "Performance fitness gear made for training at home or outdoors.",
    image: "/brands/trailform.jpg",
    href: "/categories/sports-outdoors",
  },
  {
    id: "6",
    name: "LumenDesk Studio",
    description: "Workspace lighting and desk accessories for focused productivity.",
    image: "/brands/lumendesk.jpg",
    href: "/categories/office-supplies",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Fast Shipping",
    description: "Enjoy quick delivery on everyday essentials, trend finds, and top-rated picks across the store.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Shop with confidence through a smooth, protected checkout experience on every order.",
  },
  {
    id: "3",
    icon: "star",
    title: "Premium Products",
    description: "We curate quality products that balance style, function, and everyday value.",
  },
  {
    id: "4",
    icon: "rotate",
    title: "Easy Returns",
    description: "Changed your mind? Our return process is straightforward and designed to keep shopping stress-free.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "wireless-noise-canceling-earbuds",
  "compact-espresso-machine",
  "plush-memory-foam-dog-bed",
  "smart-led-strip-kit",
  "ceramic-cookware-set",
  "polarized-everyday-sunglasses",
] as const;

export const homepageTrendingSlugs = [
  "over-ear-noise-canceling-headphones",
  "portable-bluetooth-speaker",
  "wireless-charging-stand",
  "adjustable-laptop-stand",
  "vitamin-c-skincare-set",
  "wireless-gaming-headset",
  "led-desk-lamp",
  "memory-foam-travel-pillow",
] as const;

export const homepageBestsellerSlugs = [
  "wireless-noise-canceling-earbuds",
  "portable-bluetooth-speaker",
  "digital-air-fryer-oven",
  "luxury-bath-towel-set",
  "vitamin-c-skincare-set",
  "plush-memory-foam-dog-bed",
  "wireless-gaming-headset",
  "stainless-steel-water-bottle",
] as const;

export const homepageFeaturedSlugs = [
  "over-ear-noise-canceling-headphones",
  "compact-espresso-machine",
  "luxury-bath-towel-set",
  "smart-led-strip-kit",
  "led-desk-lamp",
  "ceramic-cookware-set",
  "non-slip-yoga-mat",
  "plush-memory-foam-dog-bed",
  "wireless-charging-stand",
  "portable-bluetooth-speaker",
] as const;

export const homepageNewArrivalSlugs = [
  "kids-balance-bike",
  "professional-makeup-brush-set",
  "modular-storage-cubes",
  "portable-camping-lantern",
  "rgb-mechanical-keyboard",
  "adjustable-laptop-stand",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Everything You Need For Everyday Living",
  description:
    "Quality products across every category with prices you'll love and service you can trust.",
  buttonText: "Browse Collection",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Hand-picked favorites across electronics, home, beauty, and more — everything you need in one trusted store.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "electronics",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Gaming", slug: "gaming" },
];

export const newsletter = {
  title: "Stay Ahead of Every Deal.",
  description:
    "Subscribe to receive exclusive offers, curated collections and product launches.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const aboutSection = {
  title: "Smarter Shopping Starts Here.",
  description:
    "JGK HOLDINGS 2026 LLC brings together smart home upgrades, lifestyle staples, beauty favorites, tech, gaming, and more in one bold modern marketplace built around convenience and value.",
  checklist: [
    "Fresh finds across 12 everyday lifestyle categories",
    "Editorial merchandising with curated picks",
    "Fast nationwide shipping on popular essentials",
    "Helpful support before and after checkout",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};
