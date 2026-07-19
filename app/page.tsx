import { MagazineGridHero } from "@/components/homepage/magazine-grid-hero";
import { FeaturedDepartments } from "@/components/homepage/featured-departments";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { TrendingProducts } from "@/components/homepage/trending-products";
import { EditorialBuyingGuide } from "@/components/homepage/editorial-buying-guide";
import { BestSellers } from "@/components/homepage/best-sellers";
import { BrandSpotlight } from "@/components/homepage/brand-spotlight";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <MagazineGridHero />
      <FeaturedDepartments />
      <DealsOfTheDay />
      <TrendingProducts />
      <EditorialBuyingGuide />
      <BestSellers />
      <BrandSpotlight />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
