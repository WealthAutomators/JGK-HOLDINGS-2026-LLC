"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { featuredDepartments } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedDepartments() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Featured Departments"
          subtitle="Explore the aisles shoppers return to most — merchandised for discovery and everyday essentials."
          centered
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {featuredDepartments.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={dept.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl md:aspect-[5/4]"
              >
                <Image
                  src={dept.image}
                  alt={dept.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-6">
                  <h3 className="text-lg font-bold text-white md:text-2xl">{dept.name}</h3>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:bg-secondary group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
