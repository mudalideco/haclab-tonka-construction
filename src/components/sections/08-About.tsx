"use client";

import { SplitReveal } from "@/components/primitives/SplitReveal";
import { motion } from "framer-motion";
import Image from "next/image";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=1200&auto=format&fit=crop";

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="inline-block text-sm font-heading font-medium uppercase tracking-widest text-accent">
              About Us
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-foreground">
              <SplitReveal stagger={0.035} duration={0.9}>
                Rooted in Jinja. Built on Trust.
              </SplitReveal>
            </h2>
            <p className="mt-6 text-lg text-muted leading-relaxed">
              Tonka Construction Company Limited was founded in the industrious
              heart of Jinja city — the industrial capital of Eastern Uganda.
              What started as a vision to deliver quality construction has grown
              into a full-service engineering and building firm serving clients
              across the Busoga region and beyond.
            </p>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              Our team brings together skilled engineers, electricians, metal
              craftsmen, and project managers united by one mission: deliver
              construction that Eastern Uganda can depend on. We are registered
              under the Uganda Registration Services Bureau (Reg
              #80020001487564).
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-heading font-bold text-primary">
                  4
                </p>
                <p className="text-sm text-muted">Service Disciplines</p>
              </div>
              <div>
                <p className="text-3xl font-heading font-bold text-primary">
                  395+
                </p>
                <p className="text-sm text-muted">Facebook Followers</p>
              </div>
              <div>
                <p className="text-3xl font-heading font-bold text-primary">
                  Jinja
                </p>
                <p className="text-sm text-muted">Headquarters</p>
              </div>
              <div>
                <p className="text-3xl font-heading font-bold text-primary">
                  E. Uganda
                </p>
                <p className="text-sm text-muted">Service Region</p>
              </div>
            </div>
          </div>

          <motion.div
            className="relative aspect-[3/4] rounded-xl overflow-hidden"
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            whileInView={{ clipPath: "inset(0 0 0 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "circ.out" }}
          >
            <Image
              src={ABOUT_IMAGE}
              alt="Tonka Construction team at work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
