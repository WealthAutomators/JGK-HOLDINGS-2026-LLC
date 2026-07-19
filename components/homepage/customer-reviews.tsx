import { BadgeCheck } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";

export function CustomerReviews() {
  return (
    <section className="bg-muted/40 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Customer Reviews"
          subtitle="Verified shoppers sharing honest feedback from across the JGK marketplace."
          centered
        />
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              className={cn(
                "mb-5 break-inside-avoid rounded-2xl border border-border bg-card p-5 shadow-sm",
                index % 3 === 0 && "md:p-7",
                index % 4 === 1 && "md:pb-10"
              )}
            >
              <StarRating rating={t.rating} showCount={false} size="sm" />
              <p
                className={cn(
                  "mt-4 leading-relaxed text-muted-foreground",
                  index % 3 === 0 ? "text-[15px]" : "text-sm"
                )}
              >
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
                {t.verified !== false && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-secondary">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
