import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold tracking-tight">
              TONKA
            </h3>
            <p className="mt-3 text-primary-foreground/70 text-sm leading-relaxed">
              Uganda&apos;s trusted engineering and construction company —
              general works, electrical installation, metal fabrication, and
              engineering.
            </p>
            <p className="mt-4 text-xs text-primary-foreground/50">
              Reg #80020001487564
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "General Construction",
                "Electrical Installation",
                "Metal Works",
                "Engineering Services",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 flex-shrink-0 text-accent" />
                Spire Road, Plot 53, Jinja
              </li>
              <li>
                <a
                  href="tel:+256752501512"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-accent" />
                  +256 752 501512
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/256752501512"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  <MessageCircle className="h-4 w-4 flex-shrink-0 text-accent" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 flex-shrink-0 text-accent" />
                info@tonkaconstruction.com
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">
              Get in Touch
            </h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Ready to start your project? Get a free quote today.
            </p>
            <div className="flex flex-col gap-3">
              <Button
                variant="accent"
                size="sm"
                as="a"
                href="#contact"
                className="w-full justify-center"
              >
                Get a Free Quote
              </Button>
              <a
                href="https://www.facebook.com/profile.php?id=100064218546700"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                Follow on Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-primary-foreground/50">
              &copy; {new Date().getFullYear()} Tonka Construction Company
              Limited. All rights reserved.
            </p>
            <p className="text-xs text-primary-foreground/50">
              Powered by{" "}
              <a
                href="https://haclab.net"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent transition-colors"
              >
                Haclab Co Ltd
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
