import { NavLink } from "@/types";

export const navigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Departments", href: "/categories" },
  { label: "Deals", href: "/shop?sale=true" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Brands", href: "/#brand-spotlight" },
  { label: "Support", href: "/faq" },
];

export const utilityBarLinks = [
  { label: "Free Shipping on Orders Over $75", href: "/shipping" },
  { label: "Easy Returns", href: "/returns" },
  { label: "Secure Checkout", href: "/checkout" },
];

export const footerLinks = {
  departments: [
    { label: "Electronics", href: "/categories/electronics" },
    { label: "Home & Kitchen", href: "/categories/home-kitchen" },
    { label: "Gaming", href: "/categories/gaming" },
    { label: "Fashion", href: "/categories/fashion-accessories" },
    { label: "Sports", href: "/categories/sports-outdoors" },
    { label: "Beauty", href: "/categories/beauty" },
    { label: "Shop All", href: "/shop" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Brand Spotlight", href: "/#brand-spotlight" },
    { label: "Deals", href: "/shop?sale=true" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
