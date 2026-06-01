"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { motion } from "framer-motion";

const partners = [
  { name: "Steel & Tube Industries", industry: "Steel" },
  { name: "National Cement Co.", industry: "Cement" },
  { name: "Cable Products Ltd", industry: "Electrical" },
  { name: "Uganda Hardware Centre", industry: "Hardware" },
  { name: "Jinja Building Supplies", industry: "Materials" },
  { name: "East African Roofing", industry: "Roofing" },
];

export function PartnersSection() {
  return (
    <Section id="partners" muted className="py-16 md:py-20">
      <SectionHeader
        title="Trusted Suppliers & Partners"
        subtitle="We work with Uganda's leading material suppliers to deliver quality on every project."
      />

      <motion.div
        className="flex flex-wrap justify-center gap-4 md:gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.08 }}
      >
        {partners.map((partner) => (
          <motion.div
            key={partner.name}
            className="flex items-center gap-3 rounded-lg bg-surface border border-border px-5 py-3"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/5 text-primary font-heading font-bold text-sm">
              {partner.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-heading font-semibold text-foreground">
                {partner.name}
              </p>
              <p className="text-xs text-muted">{partner.industry}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
