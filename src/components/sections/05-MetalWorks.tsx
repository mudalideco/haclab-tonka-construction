"use client";

import { SplitReveal } from "@/components/primitives/SplitReveal";
import { motion } from "framer-motion";
import Image from "next/image";

const METAL_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop";

export function MetalWorksSection() {
  return (
    <section className="py-20 md:py-28 bg-muted-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="relative aspect-[4/3] rounded-xl overflow-hidden"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "circ.out" }}
          >
            <Image
              src={METAL_IMAGE}
              alt="Metal fabrication and welding at Tonka Construction"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <div>
            <span className="inline-block text-sm font-heading font-medium uppercase tracking-widest text-accent">
              Signature Service
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-foreground">
              <SplitReveal stagger={0.035} duration={0.9}>
                Crafted in Metal
              </SplitReveal>
            </h2>
            <p className="mt-6 text-lg text-muted leading-relaxed">
              We don&apos;t outsource our metalwork. Our in-house fabrication
              team delivers precision steel structures, custom gates, security
              solutions, and architectural metalwork — designed and built in
              Jinja. It means faster turnaround, lower costs, and quality we
              stand behind.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Custom steel gates and railings",
                "Structural steel for buildings",
                "Security bars and window guards",
                "Architectural metalwork",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent text-sm font-bold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Request Custom Fabrication
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
