import { Metadata } from "next";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ | ResumeAI Pro",
  description: "Frequently asked questions about ResumeAI Pro features and services.",
};

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-4">Frequently Asked Questions</h1>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Have a question? Check out our FAQ section below. If you can't find what you're looking for,
          feel free to contact us.
        </p>
        <FAQ />
      </div>
    </div>
  );
}
