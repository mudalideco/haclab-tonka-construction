"use client";

import { Button } from "@/components/ui/button";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { ParallaxLayer } from "@/components/primitives/ParallaxLayer";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <ParallaxLayer depth={0.2} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundPosition: "center 30%",
          }}
        />
      </ParallaxLayer>

      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight text-white">
          <SplitReveal stagger={0.04} duration={0.9}>
            Building Jinja. Building Uganda.
          </SplitReveal>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-white/80 animate-fade-up">
          Uganda&apos;s trusted engineering and construction company — general
          works, electrical installation, metal fabrication, and engineering
          since establishment.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up">
          <Button
            variant="accent"
            size="lg"
            as="a"
            href="#contact"
            className="min-w-[200px]"
          >
            Get a Free Quote
          </Button>
          <Button
            variant="outline"
            size="lg"
            as="a"
            href="#projects"
            className="min-w-[200px] border-white text-white hover:bg-white hover:text-primary"
          >
            View Our Projects
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          className="opacity-60"
        >
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}
