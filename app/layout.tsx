import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rajnishdubey.com";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rajnish Dubey | Business Intelligence Manager",
    template: "%s | Rajnish Dubey",
  },
  description:
    "Business Intelligence Manager specializing in Power BI, Python, SQL, AWS, telecom analytics, and revenue intelligence.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Rajnish Dubey | Business Intelligence Manager",
    description: "Executive business intelligence and data engineering portfolio.",
    images: [{ url: "/images/rajnish-dubey.png", width: 1024, height: 1536, alt: "Rajnish Dubey" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajnish Dubey | Business Intelligence Manager",
    description: "Executive business intelligence and data engineering portfolio.",
    images: ["/images/rajnish-dubey.png"],
  },
  manifest: "/manifest.json",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
