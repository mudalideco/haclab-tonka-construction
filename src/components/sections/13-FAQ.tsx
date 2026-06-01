"use client";

import { useState } from "react";
import { Section, SectionHeader } from "@/components/ui/section";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Do you provide free quotes?",
    a: "Yes! We visit your site, understand your requirements, and provide a detailed written quote at no cost — no obligation.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on the scope and complexity. We provide a clear timeline in our proposal and we work diligently to meet it. Every project is different, and we'll be transparent about timelines from day one.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Tonka Construction Company Limited is a fully registered Ugandan company (Reg #80020001487564). We follow all industry safety standards and regulations.",
  },
  {
    q: "Do you work outside Jinja?",
    a: "Yes! We serve all of Eastern Uganda including Iganga, Kamuli, Mayuge, Bugiri, and Mbale. We're also available for projects across the country.",
  },
  {
    q: "Can you handle both small and large projects?",
    a: "Absolutely. From a single set of custom gates to a full commercial building — our team has the skills and equipment to handle projects of any scale.",
  },
  {
    q: "How do I pay?",
    a: "We provide transparent payment schedules tied to project milestones. This means you pay as the work progresses, not all upfront.",
  },
];

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <Section id="faq" className="py-20 md:py-28">
      <SectionHeader
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before starting your project."
      />

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-border bg-surface overflow-hidden"
          >
            <button
              className="flex w-full items-center justify-between p-5 md:p-6 text-left transition-colors hover:bg-accent/5"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              aria-expanded={openIdx === idx}
            >
              <span className="font-heading font-semibold text-foreground pr-4">
                {faq.q}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 flex-shrink-0 text-muted transition-transform duration-300",
                  openIdx === idx && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence>
              {openIdx === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-5 md:pb-6 text-muted leading-relaxed border-t border-border pt-4">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}
