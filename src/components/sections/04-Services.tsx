"use client";

import { Building2, Zap, Wrench, Compass } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const services = [
  {
    icon: Building2,
    title: "General Construction",
    description:
      "Building works, civil construction, renovations, and structural works. From residential homes to commercial buildings — we deliver quality that lasts.",
    color: "text-accent",
    bgColor: "bg-accent/5",
  },
  {
    icon: Zap,
    title: "Electrical Installation",
    description:
      "Professional wiring, power systems installation, electrical maintenance, and safety compliance for residential, commercial, and industrial clients.",
    color: "text-accent",
    bgColor: "bg-accent/5",
  },
  {
    icon: Wrench,
    title: "Metal Works",
    description:
      "Custom fabrication, structural steel, gates, railings, security bars, and welding. Precision metalwork crafted in-house by our skilled team.",
    color: "text-accent",
    bgColor: "bg-accent/5",
  },
  {
    icon: Compass,
    title: "Engineering Services",
    description:
      "Project design, structural analysis, project management, and technical consultancy. Expert guidance from concept to completion.",
    color: "text-accent",
    bgColor: "bg-accent/5",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function ServicesSection() {
  return (
    <Section id="services" className="py-20 md:py-28">
      <SectionHeader
        title="Our Services"
        subtitle="Four specialized disciplines under one roof — delivering complete construction solutions across Eastern Uganda."
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className={cn(
                "group rounded-xl border border-border bg-surface p-8 transition-all duration-300 hover:shadow-lg hover:border-accent/30"
              )}
            >
              <div
                className={cn(
                  "mb-5 flex h-14 w-14 items-center justify-center rounded-lg",
                  service.bgColor
                )}
              >
                <Icon className={cn("h-7 w-7", service.color)} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-muted leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
