"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const advantages = [
  "Licensed & registered Ugandan company",
  "In-house metal fabrication (faster, cheaper)",
  "Jinja-based — no travel overhead",
  "4 service disciplines under one roof",
  "WhatsApp-responsive communication",
];

const competitorIssues = [
  "Subcontract metalwork (delays, markup)",
  "Kampala-based (travel costs passed to you)",
  "Limited to one trade",
  "Hard to reach after hours",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export function WhyTonkaSection() {
  return (
    <Section id="why-tonka" muted className="py-20 md:py-28">
      <SectionHeader
        title="Why Choose Tonka?"
        subtitle="We compete on quality, speed, and local knowledge. Here's how we compare."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <motion.div
          className="rounded-xl bg-surface border border-border p-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-2">
            <span className="text-success">✓</span> Tonka Advantages
          </h3>
          <ul className="space-y-4">
            {advantages.map((item) => (
              <motion.li
                key={item}
                variants={itemVariants}
                className="flex items-start gap-3"
              >
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-success" />
                <span className="text-foreground">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="rounded-xl bg-surface border border-border p-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-2">
            <span className="text-destructive">✕</span> What Competitors Do
          </h3>
          <ul className="space-y-4">
            {competitorIssues.map((item) => (
              <motion.li
                key={item}
                variants={itemVariants}
                className="flex items-start gap-3"
              >
                <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive/70" />
                <span className="text-muted">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}
