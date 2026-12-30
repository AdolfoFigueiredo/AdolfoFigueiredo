import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Onest, Newsreader, JetBrains_Mono, Ms_Madi } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealProvider from "@/components/RevealProvider";
import { site } from "@content/site";
import "./globals.css";
import "./components.css";

const sans = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const signature = Ms_Madi({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ms-madi",
  display: "swap",
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  jobTitle: "Backend Developer · Systems Architecture",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Luanda",
    addressCountry: "AO",
  },
  knowsAbout: [
    "Backend development",
    "Relational data modelling",
    "SQL",
    "PostgreSQL",
    "MySQL",
    "System architecture",
    "Docker",
  ],
  sameAs: [site.github, site.linkedin],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  author: { "@id": `${site.url}/#person` },
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${site.url}/rss.xml`,
    },
  },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Adolfo Figueiredo",
    "backend developer Luanda",
    "arquitectura de sistemas",
    "modelação de dados",
    "SQL",
    "PostgreSQL",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  other: {
    "theme-color": "#f9f8f5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="pt"
      className={`${sans.variable} ${display.variable} ${mono.variable} ${signature.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(!t){t='light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Saltar para o conteúdo
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RevealProvider />
        <SpeedInsights />
      </body>
    </html>
  );
}
