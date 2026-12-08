import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioData } from "./data/portfolio";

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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://imran-kazmi-portfolio.example.com";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FC" },
    { media: "(prefers-color-scheme: dark)", color: "#060913" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Imran Kazmi | Agentic AI Engineer & AI/ML Researcher",
    template: "%s | Muhammad Imran Kazmi",
  },
  description: portfolioData.summary,
  keywords: [
    "Muhammad Imran Kazmi",
    "Agentic AI Engineer",
    "PhD Scholar Generative AI",
    "AI/ML Researcher",
    "n8n Automation",
    "RAG Pipelines",
    "Deep Learning",
    "Healthcare Informatics",
    "IQRA University",
    "Islamabad",
    "Pakistan",
  ],
  authors: [{ name: portfolioData.identity.name }],
  creator: portfolioData.identity.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: portfolioData.identity.name,
    title: "Muhammad Imran Kazmi | Agentic AI Engineer & AI/ML Researcher",
    description: portfolioData.summary,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Imran Kazmi | Agentic AI Engineer & AI/ML Researcher",
    description: portfolioData.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioData.identity.name,
  jobTitle:
    "Agentic AI Engineer, PhD Scholar (Generative AI), Senior Lecturer & AI/ML Researcher",
  email: `mailto:${portfolioData.identity.email}`,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "IQRA University",
  },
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
    "Healthcare Informatics",
    "Computer Vision",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
