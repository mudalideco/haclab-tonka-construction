import type { Metadata } from "next";
import { Sora, Figtree } from "next/font/google";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Tonka Construction Company Limited — Uganda's Engineering & Construction Company",
  description:
    "Tonka Construction in Jinja, Uganda: General construction, electrical installation, metal works & engineering services. Free quotes. WhatsApp +256 752 501512.",
  openGraph: {
    title: "Tonka Construction Company Limited",
    description:
      "Uganda's trusted engineering and construction company — general works, electrical installation, metal fabrication, and engineering.",
    type: "website",
    locale: "en_UG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${figtree.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Tonka Construction Company Limited",
              description:
                "Construction, electrical installation, metal works & engineering services",
              telephone: "+256752501512",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Spire Road, Plot 53",
                addressLocality: "Jinja",
                addressCountry: "UG",
              },
              url: "https://tonka-construction.pages.dev",
              areaServed: ["Jinja", "Eastern Uganda"],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
