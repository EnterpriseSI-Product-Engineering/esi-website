import "./index.css";
import { Space_Grotesk } from "next/font/google";
import Navbar from "@/components/common/Navbar";
import CTA from "@/components/common/CTA";
import Footer from "@/components/common/Footer";
import ClientProviders from "@/components/common/ClientProviders";
import JsonLd from "@/components/common/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  LEGAL_NAME,
  LOGO_URL,
  THEME_COLOR,
  CONTACT_EMAIL,
  SOCIAL_PROFILES,
} from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport = {
  themeColor: THEME_COLOR,
};

export const metadata = {
  applicationName: SITE_NAME,
  publisher: LEGAL_NAME,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: "EnterpriseSI - Accelerating Enterprise AI Journey",
    description:
      "Enterprise AI training, agentic AI platforms and AI-native workforce programs.",
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: "EnterpriseSI - Accelerating Enterprise AI Journey",
    template: "%s | EnterpriseSI",
  },
  description:
    "Enterprise AI training and agentic AI platforms: courses, labs and AI-native workforce programs for digital business transformation.",
  icons: {
    icon: [
      { url: "/logo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/logo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/logo/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={spaceGrotesk.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-[#f9f7ef]" suppressHydrationWarning>
        <Navbar />
        <main className="w-full min-h-screen bg-[#f9f7ef]">{children}</main>
        <CTA />
        <Footer />
        <ClientProviders />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            publisher: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en",
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            legalName: LEGAL_NAME,
            url: SITE_URL,
            logo: LOGO_URL,
            description:
              "Enterprise AI training, agentic AI platforms and AI-native workforce programs.",
            sameAs: Object.values(SOCIAL_PROFILES),
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "sales",
                email: CONTACT_EMAIL,
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
