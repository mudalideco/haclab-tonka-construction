"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Tonka did the electrical installation for our new office block — professional, on time, and the wiring was clean. Would recommend.",
    author: "Local Business Owner",
    location: "Jinja",
    rating: 5,
  },
  {
    quote:
      "They fabricated custom security gates for our compound. The welding is excellent and the price was fair.",
    author: "Residential Client",
    location: "Njeru",
    rating: 5,
  },
  {
    quote:
      "Best construction team we've worked with in Jinja. They handled everything from foundation to finishing.",
    author: "Property Developer",
    location: "Jinja",
    rating: 5,
  },
  {
    quote:
      "We hired Tonka for a commercial build-out. Their project management kept everything on schedule despite challenges.",
    author: "Business Owner",
    location: "Iganga",
    rating: 4,
  },
];

export function TestimonialsSection() {
  return (
    <Section id="testimonials" className="py-20 md:py-28">
      <SectionHeader
        title="What Our Clients Say"
        subtitle="Real feedback from real clients across Eastern Uganda."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            className="rounded-xl bg-surface border border-border p-6 md:p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < t.rating
                      ? "fill-accent text-accent"
                      : "text-border"
                  }`}
                />
              ))}
            </div>
            <p className="text-foreground leading-relaxed italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm font-heading font-semibold text-foreground">
                {t.author}
              </p>
              <p className="text-xs text-muted">{t.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
