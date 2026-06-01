"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const BLOG_IMG_1 =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop";

const posts = [
  {
    title: "5 Questions to Ask Before Hiring a Contractor in Jinja",
    excerpt:
      "Don't start your construction project without asking these essential questions. Save time, money, and stress.",
    image: BLOG_IMG_1,
  },
  {
    title: "Why In-House Metal Fabrication Saves You Money",
    excerpt:
      "Most contractors subcontract metal work. Here's why having it in-house means better quality and lower costs.",
    image: BLOG_IMG_1,
  },
  {
    title: "Electrical Safety: What Every Homeowner Should Know",
    excerpt:
      "Simple electrical safety tips every Ugandan homeowner should follow. Protect your family and your property.",
    image: BLOG_IMG_1,
  },
];

export function BlogSection() {
  return (
    <Section id="blog" muted className="py-20 md:py-28">
      <SectionHeader
        title="From Our Blog"
        subtitle="Tips and insights from the Tonka team on construction, safety, and smart building."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, idx) => (
          <motion.article
            key={post.title}
            className="group rounded-xl overflow-hidden bg-surface border border-border"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <div className="aspect-[16/9] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-5">
              <h3 className="font-heading font-semibold text-foreground group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button variant="ghost" size="md" as="a" href="#">
          Read Our Blog <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}
