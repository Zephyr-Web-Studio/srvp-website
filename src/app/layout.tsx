import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Kannada, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  getAcademicLevels,
  getContact,
  getInstitution,
  getNavigationAvailability,
} from "@/lib/content";
import { DEFAULT_SITE_NAME, getSiteUrl, isProductionIndexingEnabled } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Preloaded so Kannada text renders cleanly when the owner attaches the language-switcher script.
const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kannada",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#102B49",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: DEFAULT_SITE_NAME,
    template: `%s | ${DEFAULT_SITE_NAME}`,
  },
  description:
    "Unified official website preview for Shri Renuka Vidya Peetha School & PU College — covering School education, Pre-University (1st & 2nd PUC), admissions information, facilities, gallery, and notices.",
  robots: isProductionIndexingEnabled()
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const institution = getInstitution();
  const contact = getContact();
  const academicLevels = getAcademicLevels();
  const navAvailability = getNavigationAvailability();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${notoKannada.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header
          institution={institution}
          contact={contact}
          availability={navAvailability}
        />

        <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
          {children}
        </main>

        <Footer
          institution={institution}
          contact={contact}
          academicLevels={academicLevels}
          availability={navAvailability}
        />

        {/*
          ======================================================================
          LANGUAGE SWITCHER SCRIPT INTEGRATION HOOK (Deferred per docs/DECISIONS.md D-03)
          ----------------------------------------------------------------------
          Attach your approved third-party / drop-in language translation script
          here using Next.js <Script strategy="afterInteractive" ... /> once ready.
          Mount container provided in the top utility bar: #language-switcher-slot
          See docs/LANGUAGE_SCRIPT_INTEGRATION.md for exact setup instructions.
          ======================================================================
        */}
      </body>
    </html>
  );
}
