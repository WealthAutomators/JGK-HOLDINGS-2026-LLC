"use client";

import { Zap } from "lucide-react";
import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Carousel } from "@/components/ui/carousel";
import { FlashDealCard } from "@/components/homepage/flash-deal-card";

export function DealsOfTheDay() {
  const deals = getProductsBySlugs(homepageDealsSlugs);

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="overflow-hidden rounded-2xl border border-border bg-dark p-6 text-white shadow-sm md:p-8">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                <Zap className="h-3.5 w-3.5" /> Flash Deals
              </span>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Limited-Time Marketplace Deals</h2>
              <p className="mt-2 max-w-xl text-sm text-white/70 md:text-base">
                Save on trending picks across tech, home, and lifestyle before the clock runs out.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-white/70">Ends in:</span>
              <CountdownTimer endTime={dealsEndTime} />
            </div>
          </div>
          <Carousel slidesToShow={4} className="px-8">
            {deals.map((product) => (
              <FlashDealCard key={product.id} product={product} />
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  );
}
