import { cn } from "@/lib/utils";
import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  muted?: boolean;
}

export function Section({
  children,
  className,
  id,
  dark,
  muted,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24",
        dark && "bg-primary text-primary-foreground",
        muted && "bg-muted-surface",
        !dark && !muted && "bg-background",
        className
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  className,
  light,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16 max-w-2xl",
        light ? "text-primary-foreground" : "text-foreground",
        className
      )}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-lg md:text-xl max-w-xl",
            light ? "text-primary-foreground/80" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
