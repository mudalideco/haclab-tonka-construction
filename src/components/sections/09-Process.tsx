"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { motion } from "framer-motion";
import { PhoneCall, FileText, HardHat, Handshake } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Consultation",
    description:
      "We visit your site, listen to your needs, take measurements, and discuss your vision. No obligation, no pressure.",
  },
  {
    icon: FileText,
    title: "Proposal",
    description:
      "You receive a detailed written quote with timeline, material plan, and payment schedule tied to milestones.",
  },
  {
    icon: HardHat,
    title: "Construction",
    description:
      "Our team executes with precision. We keep you updated at every stage with progress reports and photos.",
  },
  {
    icon: Handshake,
    title: "Handover",
    description:
      "Final inspection, walk-through, and after-service support. Your project is complete — on time and on budget.",
  },
];

export function ProcessSection() {
  return (
    <Section id="process" className="py-20 md:py-28">
      <SectionHeader
        title="How It Works"
        subtitle="A straightforward process from consultation to completion. No surprises, no hidden costs."
      />
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="space-y-12 md:space-y-0 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                className="md:flex md:gap-12 md:items-start relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                <div className="hidden md:flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white relative z-10">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>

                <div className="md:hidden flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-heading font-bold uppercase tracking-wider text-accent">
                    Step {idx + 1}
                  </span>
                </div>

                <div className="flex-1 md:pt-3">
                  <span className="hidden md:inline-block text-sm font-heading font-bold uppercase tracking-wider text-accent">
                    Step {idx + 1}
                  </span>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mt-1">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-muted leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
