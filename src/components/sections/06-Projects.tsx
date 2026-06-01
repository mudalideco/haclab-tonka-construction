"use client";

import { useState } from "react";
import { Section, SectionHeader } from "@/components/ui/section";
import { motion } from "framer-motion";
import Image from "next/image";

const PROJECT_IMG_1 =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop";
const PROJECT_IMG_2 =
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop";
const PROJECT_IMG_3 =
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop";
const PROJECT_IMG_4 =
  "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=800&auto=format&fit=crop";

const projects = [
  {
    title: "Commercial Building Construction",
    category: "General Construction",
    location: "Jinja City",
    image: PROJECT_IMG_1,
    description:
      "Full-service construction of a modern commercial building in downtown Jinja.",
  },
  {
    title: "Office Electrical Installation",
    category: "Electrical Installation",
    location: "Njeru",
    image: PROJECT_IMG_2,
    description:
      "Complete electrical wiring and power system installation for a new office complex.",
  },
  {
    title: "Custom Steel Gates",
    category: "Metal Works",
    location: "Jinja",
    image: PROJECT_IMG_3,
    description:
      "Custom-designed steel security gates and railings for a residential compound.",
  },
  {
    title: "Residential Development",
    category: "Full-Service Project",
    location: "Iganga",
    image: PROJECT_IMG_4,
    description:
      "Complete construction from foundation to finishing for a family home.",
  },
];

export function ProjectsSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  return (
    <Section id="projects" className="py-20 md:py-28">
      <SectionHeader
        title="Featured Projects"
        subtitle="A selection of projects showcasing our craftsmanship across all four service areas."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            className="group relative rounded-xl overflow-hidden bg-surface border border-border cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => {
              setLightboxIdx(idx);
              setLightboxOpen(true);
            }}
          >
            <div className="aspect-[4/3] overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className={`object-cover transition-all duration-500 ${
                  hoveredIdx === idx ? "scale-110" : "scale-100"
                }`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="p-5">
              <span className="text-xs font-heading font-medium uppercase tracking-wider text-accent">
                {project.category}
              </span>
              <h3 className="mt-1 text-lg font-heading font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{project.location}</p>
              <p className="mt-2 text-sm text-muted line-clamp-2">
                {project.description}
              </p>
            </div>
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
          </motion.div>
        ))}
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="max-w-4xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={projects[lightboxIdx].image}
              alt={projects[lightboxIdx].title}
              width={800}
              height={600}
              className="max-h-[70vh] w-auto rounded-lg object-contain"
            />
            <p className="mt-4 text-center text-white text-lg font-heading font-semibold">
              {projects[lightboxIdx].title}
            </p>
            <p className="text-center text-white/60 text-sm">
              {projects[lightboxIdx].category} — {projects[lightboxIdx].location}
            </p>
          </div>
        </div>
      )}
    </Section>
  );
}
