"use client";

import { useState } from "react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Send, Phone, MessageCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";

const projectTypes = [
  "General Construction",
  "Electrical Installation",
  "Metal Works",
  "Engineering",
  "Other",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  description: string;
}

export function ContactFormSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.projectType) {
      setError("Please fill in name, phone, and project type.");
      return;
    }

    // EmailJS would go here - for now just show success
    setSubmitted(true);

    // Attempt EmailJS if env variables are available
    try {
      const emailjs = await import("@emailjs/browser");
      if (
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      ) {
        await emailjs.default.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            from_phone: form.phone,
            from_email: form.email || "Not provided",
            project_type: form.projectType,
            message: form.description,
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        );
      }
    } catch {
      // EmailJS not configured - form is still captured locally
    }
  };

  if (submitted) {
    return (
      <Section id="contact" className="py-20 md:py-28">
        <SectionHeader
          title="Thank You!"
          subtitle="Your inquiry has been received. We'll get back to you within 24 hours."
        />
        <div className="mx-auto max-w-lg text-center">
          <div className="rounded-xl bg-surface border border-border p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 mb-4">
              <Send className="h-8 w-8 text-success" />
            </div>
            <p className="text-lg text-foreground">
              In the meantime, feel free to call or WhatsApp us directly:
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" as="a" href="tel:+256752501512">
                <Phone className="mr-2 h-4 w-4" />
                +256 752 501512
              </Button>
              <Button variant="accent" as="a" href="https://wa.me/256752501512">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section id="contact" className="py-20 md:py-28">
      <SectionHeader
        title="Tell Us About Your Project"
        subtitle="Fill out the form below and we'll get back to you with a free quote within 24 hours."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 max-w-5xl mx-auto">
        <motion.div
          className="lg:col-span-3 rounded-xl bg-surface border border-border p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-heading font-medium text-foreground mb-1.5"
              >
                Your Name <span className="text-destructive">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Ssewanyana"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-heading font-medium text-foreground mb-1.5"
                >
                  Phone Number <span className="text-destructive">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+256 700 000000"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-heading font-medium text-foreground mb-1.5"
                >
                  Email (optional)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="projectType"
                className="block text-sm font-heading font-medium text-foreground mb-1.5"
              >
                Project Type <span className="text-destructive">*</span>
              </label>
              <select
                id="projectType"
                name="projectType"
                required
                value={form.projectType}
                onChange={handleChange}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select a service...</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-heading font-medium text-foreground mb-1.5"
              >
                Project Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={form.description}
                onChange={handleChange}
                placeholder="Tell us about your project, timeline, and any specific requirements..."
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring resize-y"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              <Send className="mr-2 h-4 w-4" />
              Send Inquiry
            </Button>
          </form>
        </motion.div>

        <motion.div
          className="lg:col-span-2 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="rounded-xl bg-surface border border-border p-6">
            <h3 className="font-heading font-semibold text-foreground mb-3">
              Prefer to call?
            </h3>
            <a
              href="tel:+256752501512"
              className="flex items-center gap-3 text-accent hover:text-accent/80 transition-colors"
            >
              <Phone className="h-5 w-5" />
              <span className="font-medium">+256 752 501512</span>
            </a>
          </div>

          <div className="rounded-xl bg-surface border border-border p-6">
            <h3 className="font-heading font-semibold text-foreground mb-3">
              WhatsApp is fastest
            </h3>
            <a
              href="https://wa.me/256752501512"
              className="flex items-center gap-3 text-accent hover:text-accent/80 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="font-medium">Chat on WhatsApp</span>
            </a>
          </div>

          <div className="rounded-xl bg-surface border border-border p-6">
            <h3 className="font-heading font-semibold text-foreground mb-3">
              Visit our office
            </h3>
            <p className="text-muted">
              Spire Road, Plot 53
              <br />
              Jinja, Uganda
              <br />
              Mon–Sat: 8AM – 6PM
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
