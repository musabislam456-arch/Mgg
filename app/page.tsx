import { Metadata } from "next";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Templates from "@/components/Templates";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import BlogPreview from "@/components/BlogPreview";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Free AI Resume Builder & ATS CV Maker for Pakistan & India | ResumeAI Pro",
  description:
    "Create ATS-friendly professional resumes instantly with AI. Free AI Resume Builder for Pakistan & India with PDF export, cover letters, premium templates, and AI career tools.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <Features />
      <Templates />
      <Pricing />
      <Testimonials />
      <BlogPreview />
      <FAQ />
      <CTA />
    </div>
  );
}
