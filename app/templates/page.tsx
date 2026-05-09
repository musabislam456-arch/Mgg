import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Templates | ResumeAI Pro",
  description: "Browse 50+ professional ATS-friendly resume templates.",
};

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">Resume Templates</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Choose from our collection of professional, ATS-optimized templates.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition"
            >
              <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded mb-4" />
              <h3 className="font-semibold text-lg">Template {i + 1}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Professional template for all industries
              </p>
              <button className="w-full px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition">
                Use Template
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
