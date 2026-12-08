import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioData } from "./data/portfolio";
import { getSiteUrl } from "./lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();
const seoTitle =
  "Muhammad Imran Kazmi | Agentic AI Engineer & AI/ML Researcher";
const seoDescription =
  "Portfolio of Muhammad Imran Kazmi — Agentic AI Engineer, PhD Scholar in Generative AI, Senior Lecturer at IQRA University, and AI/ML Healthcare Informatics Researcher.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9FC" },
    { media: "(prefers-color-scheme: dark)", color: "#060913" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: "%s | Muhammad Imran Kazmi",
  },
  description: seoDescription,
  applicationName: "Muhammad Imran Kazmi Portfolio",
  category: "Artificial Intelligence & Machine Learning",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Muhammad Imran Kazmi",
    "Imran Kazmi",
    "Agentic AI Engineer",
    "PhD Scholar Generative AI",
    "AI/ML Researcher",
    "Senior Lecturer IQRA University",
    "n8n Automation Expert",
    "RAG Pipelines",
    "LLM Orchestration",
    "Deep Learning",
    "Machine Learning",
    "Healthcare Informatics AI",
    "Computer Vision",
    "AI Trainer Atomcamp",
    "Islamabad",
    "Pakistan",
  ],
  authors: [
    {
      name: portfolioData.identity.name,
      url: portfolioData.identity.linkedin,
    },
  ],
  creator: portfolioData.identity.name,
  publisher: portfolioData.identity.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: portfolioData.identity.name,
    title: seoTitle,
    description: seoDescription,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Muhammad Imran Kazmi — Agentic AI Engineer & AI/ML Researcher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${portfolioData.identity.name} — Portfolio`,
      description: seoDescription,
      inLanguage: "en-US",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: seoTitle,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: portfolioData.identity.name,
      url: siteUrl,
      image: `${siteUrl}${portfolioData.identity.photo.src}`,
      description: portfolioData.summary,
      jobTitle:
        "Agentic AI Engineer, PhD Scholar (Generative AI), Senior Lecturer & AI/ML Researcher",
      email: `mailto:${portfolioData.identity.email}`,
      worksFor: [
        {
          "@type": "CollegeOrUniversity",
          name: "IQRA University, Islamabad (H-9 Campus)",
        },
        {
          "@type": "Organization",
          name: "Tech 7 Group",
        },
        {
          "@type": "Organization",
          name: "Atomcamp",
        },
      ],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Riphah International University, Islamabad",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "University of Agriculture, Faisalabad",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Government College University, Faisalabad",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Islamabad",
        addressCountry: "PK",
      },
      sameAs: [portfolioData.identity.linkedin],
      knowsAbout: [
        "Agentic AI Systems",
        "Generative AI",
        "Deep Learning",
        "Machine Learning",
        "Retrieval-Augmented Generation",
        "n8n Workflow Automation",
        "LLM Orchestration",
        "Healthcare Informatics",
        "Computer Vision",
        "Natural Language Processing",
      ],
    },
  ],
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('portfolio-theme');
    var theme = t === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-main)] antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
