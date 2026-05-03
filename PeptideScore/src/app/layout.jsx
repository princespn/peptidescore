import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/contexts/AuthContext";
import { ReviewModalProvider } from '@/contexts/ReviewModalContext';
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { AddVendorProvider } from "@/contexts/AddVendorContext";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "PeptideScore | Advanced Peptide Analysis & Bioinformatics Platform",
  description:
    "PeptideScore is an advanced platform for peptide analysis, scoring, and bioinformatics — empowering researchers in drug discovery, proteomics, and life sciences.",
  keywords: [
    "peptide analysis",
    "peptide scoring",
    "bioinformatics platform",
    "drug discovery",
    "proteomics",
    "life sciences",
    "research tools",
  ],
  metadataBase: new URL("https://www.peptidescore.com"),
  alternates: {
    canonical: "https://www.peptidescore.com",
  },
  openGraph: {
    title: "PeptideScore | Advanced Peptide Analysis & Bioinformatics Platform",
    description:
      "Analyze, score, and interpret peptides with precision. Designed for research, development, and bioinformatics professionals.",
    url: "https://www.peptidescore.com",
    siteName: "PeptideScore",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PeptideScore Platform Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PeptideScore | Advanced Peptide Analysis & Bioinformatics Platform",
    description:
      "Accelerate your research with advanced peptide analysis, scoring, and visualization tools.",
    images: ["/og-image.jpg"],
    creator: "@PeptideScore",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.variable} antialiased`}>
          <AuthProvider>
            <ReviewModalProvider>
              <AddVendorProvider>
                <div className="min-h-screen flex flex-col">
                  <Header />
                  <Toaster
                    position="top-left"
                    richColors
                    theme="light"
                    closeButton
                    expand={false}
                  />
                  <main className="flex-grow">{children}</main>
                  <Footer />
                </div>
              </AddVendorProvider>
            </ReviewModalProvider>
          </AuthProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
