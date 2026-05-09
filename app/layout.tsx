import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Free AI Resume Builder & ATS CV Maker for Pakistan & India | ResumeAI Pro",
  description:
    "Create ATS-friendly professional resumes instantly with AI. Free AI Resume Builder for Pakistan & India with PDF export, cover letters, premium templates, and AI career tools.",
  keywords: [
    "free ai resume builder",
    "ats cv maker",
    "ai cv maker pakistan",
    "resume builder india",
    "online cv maker free",
    "ai cover letter generator",
    "fiverr resume builder",
    "ats resume checker",
    "fresher resume builder",
    "ai resume optimization",
  ],
  openGraph: {
    title: "Free AI Resume Builder & ATS CV Maker for Pakistan & India | ResumeAI Pro",
    description:
      "Create ATS-friendly professional resumes instantly with AI. Free AI Resume Builder for Pakistan & India with PDF export, cover letters, premium templates, and AI career tools.",
    url: "https://resumeai-pro.com",
    siteName: "ResumeAI Pro",
    images: [
      {
        url: "https://resumeai-pro.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ResumeAI Pro - AI Resume Builder",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Resume Builder & ATS CV Maker for Pakistan & India | ResumeAI Pro",
    description:
      "Create ATS-friendly professional resumes instantly with AI. Free AI Resume Builder for Pakistan & India with PDF export, cover letters, premium templates, and AI career tools.",
    images: ["https://resumeai-pro.com/twitter-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
  alternates: {
    canonical: "https://resumeai-pro.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://resumeai-pro.com" />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
