import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Nav from "@/components/Nav";
import { profile } from "@/data/profile";
import "./globals.css";
const sans = Poppins({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: `${profile.name} — Cryptography & Security`, template: `%s · ${profile.name}` },
  description: profile.tagline,
  openGraph: { title: profile.name, description: profile.tagline, type: "website", url: site },
  twitter: { card: "summary", title: profile.name, description: profile.tagline },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role, url: site, sameAs: [profile.github, profile.linkedin], email: profile.email };
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Nav />
          <main>{children}</main>
          <footer className="mx-auto max-w-5xl px-5 py-10 text-center font-mono text-xs text-muted">© {new Date().getFullYear()} {profile.name} · {profile.location}</footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
