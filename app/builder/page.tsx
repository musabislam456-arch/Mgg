import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Builder | ResumeAI Pro",
  description: "Build your professional resume with AI. Choose templates, customize content, and export instantly.",
};

export default function ResumeBuilderPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">Resume Builder</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Start building your professional resume. This feature will be implemented with full resume editor,
          template selection, AI suggestions, and export capabilities.
        </p>

        {/* Placeholder for resume builder */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-12 text-center">
          <h2 className="text-2xl font-semibold mb-4">Resume Editor</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Full resume builder interface with live preview coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
