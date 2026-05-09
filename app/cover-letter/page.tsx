import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cover Letter Generator | ResumeAI Pro",
  description: "Generate professional cover letters with AI. Customize for any job position.",
};

export default function CoverLetterPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">Cover Letter Generator</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Generate compelling cover letters tailored to your target job position.
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Cover Letter Editor</h2>
          <p className="text-gray-600 dark:text-gray-400">
            AI-powered cover letter generator interface coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
