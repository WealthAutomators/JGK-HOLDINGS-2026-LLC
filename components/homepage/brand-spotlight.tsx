"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { brandSpotlight } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function BrandSpotlight() {
  return (
    <section id="brand-spotlight" className="scroll-mt-28 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Brand Spotlight"
          subtitle="A curated partner showcase featuring the labels shoppers trust across every aisle."
          centered
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {brandSpotlight.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={brand.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">{brand.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {brand.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-secondary transition-colors group-hover:text-primary">
                    Explore collection →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
