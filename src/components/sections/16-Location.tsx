"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import dynamic from "next/dynamic";

const MapSection = dynamic(
  () => import("@/components/sections/10-MapInner"),
  { ssr: false, loading: () => <div className="h-[350px] rounded-xl bg-muted-surface animate-pulse" /> }
);

export function LocationSection() {
  return (
    <Section id="location" className="py-20 md:py-28">
      <SectionHeader
        title="Visit Us"
        subtitle="Come see us at our office in Jinja, or reach out through any of the channels below."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-6">
          {[
            {
              icon: MapPin,
              label: "Address",
              value: "Spire Road, Plot 53, Jinja, Uganda",
            },
            {
              icon: Phone,
              label: "Phone",
              value: "+256 752 501512",
              href: "tel:+256752501512",
            },
            {
              icon: MessageCircle,
              label: "WhatsApp",
              value: "+256 752 501512",
              href: "https://wa.me/256752501512",
            },
            {
              icon: Clock,
              label: "Business Hours",
              value: "Mon–Sat: 8:00 AM – 6:00 PM",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-xl bg-surface border border-border p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-foreground font-medium hover:text-accent transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-foreground font-medium">{item.value}</p>
                )}
              </div>
            </div>
          ))}

          <a
            href="https://www.facebook.com/profile.php?id=100064218546700"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
            Follow us on Facebook
          </a>
        </div>

        <div className="rounded-xl overflow-hidden border border-border min-h-[350px]">
          <MapSection />
        </div>
      </div>
    </Section>
  );
}
