"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { magazineHero } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function MagazineGridHero() {
  const { feature, panels } = magazineHero;

  return (
    <section className="bg-background py-6 md:py-8">
      <Container>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="group relative min-h-[320px] overflow-hidden rounded-2xl md:min-h-[420px] lg:min-h-[520px]"
          >
            <Image
              src={feature.image}
              alt={feature.headline.replace("\n", " ")}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 65vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-primary/10" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
                JGK Marketplace
              </p>
              <h1 className="max-w-xl whitespace-pre-line text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {feature.headline}
              </h1>
              <p className="mt-3 max-w-md text-sm text-white/85 sm:text-base">
                {feature.description}
              </p>
              <div className="mt-6">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-secondary hover:text-white">
                  <Link href={feature.ctaLink}>{feature.ctaText}</Link>
                </Button>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {panels.map((panel, index) => (
              <motion.div
                key={panel.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * (index + 1) }}
              >
                <Link
                  href={panel.ctaLink}
                  className="group relative flex min-h-[148px] overflow-hidden rounded-2xl md:min-h-[200px] lg:min-h-[252px]"
                >
                  <Image
                    src={panel.image}
                    alt={panel.headline}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 1024px) 50vw, 18vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/25 to-transparent transition-colors duration-300 group-hover:from-primary/90" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5">
                    <h2 className="text-base font-bold text-white md:text-lg">{panel.headline}</h2>
                    <p className="mt-1 text-xs text-white/75 md:text-sm">{panel.description}</p>
                    <span className="mt-3 inline-flex text-xs font-semibold uppercase tracking-wider text-secondary transition-colors group-hover:text-white">
                      {panel.ctaText} →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
