"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const MapSection = dynamic(
  () => import("@/components/sections/10-MapInner"),
  { ssr: false, loading: () => <div className="h-[300px] rounded-xl bg-muted-surface animate-pulse" /> }
);

const areas = {
  primary: ["Jinja City", "Jinja Municipality", "Njeru", "Buwenge"],
  regional: ["Iganga", "Kamuli", "Mayuge", "Bugiri", "Mbale"],
  nationwide: "Available for projects across Uganda, especially the Eastern Region.",
};

export function ServiceAreasSection() {
  return (
    <Section id="service-areas" muted className="py-20 md:py-28">
      <SectionHeader
        title="Service Areas"
        subtitle="Based in Jinja, serving Eastern Uganda and beyond."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-8">
          <motion.div
            className="rounded-xl bg-surface border border-border p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <MapPin className="h-5 w-5 text-accent" />
              Primary Coverage
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {areas.primary.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center rounded-full bg-primary/5 px-3 py-1.5 text-sm font-medium text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="rounded-xl bg-surface border border-border p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
              <MapPin className="h-5 w-5 text-accent" />
              Regional Coverage
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {areas.regional.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="rounded-xl bg-surface border border-border p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h3 className="text-lg font-heading font-bold text-foreground">
              Nationwide
            </h3>
            <p className="mt-2 text-muted">{areas.nationwide}</p>
          </motion.div>
        </div>

        <div className="rounded-xl overflow-hidden border border-border min-h-[300px]">
          <MapSection />
        </div>
      </div>
    </Section>
  );
}
