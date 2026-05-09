import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | ResumeAI Pro",
  description: "Read our latest articles on resume writing and career growth.",
};

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  // This would typically fetch the blog post from Firebase
  const article = {
    title: "How to Optimize Your Resume for ATS",
    author: "ResumeAI Team",
    date: "2024-05-01",
    category: "ATS Tips",
    readingTime: 5,
    content: `
      Applicant Tracking Systems (ATS) are used by most companies to filter resumes before a human recruiter sees them. 
      Here are the best practices to ensure your resume passes through ATS systems:

      ## Use Standard Formatting
      Avoid fancy fonts, graphics, and complex layouts. Stick to standard fonts and simple formatting.

      ## Include Relevant Keywords
      Use industry-specific keywords that match the job description.

      ## Use Standard Section Headings
      Stick to headings like "Experience", "Education", "Skills", etc.

      ## Save in Compatible Format
      Save your resume as .docx or PDF for best compatibility.

      ## Avoid Tables and Columns
      Use simple bullet points instead of tables or multi-column layouts.

      ## Include Proper Contact Information
      Make sure your contact details are clearly listed at the top.

      By following these tips, you'll significantly improve your chances of getting past ATS systems and landing interviews!
    `,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* Article Header */}
        <article>
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full">
                {article.category}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {article.readingTime} min read
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              {article.title}
            </h1>

            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 border-t border-b border-gray-200 dark:border-gray-700 py-4">
              <div>
                <span className="font-semibold">{article.author}</span>
                <span className="mx-2">•</span>
                <time>{new Date(article.date).toLocaleDateString()}</time>
              </div>
            </div>
          </header>

          {/* Article Content */}
          <div className="prose prose-invert max-w-none mb-12">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
              {article.content}
            </p>
          </div>

          {/* Article Footer */}
          <footer className="border-t border-gray-200 dark:border-gray-700 pt-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {article.author}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Career coach and resume expert
                </p>
              </div>
            </div>
          </footer>
        </article>

        {/* Related Articles */}
        <section className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Related Articles
          </h2>
          <div className="grid gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 hover:shadow-lg transition">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Related Article {i}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Discover more tips and strategies for your career growth.
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
