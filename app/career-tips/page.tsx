import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Career Tips | ResumeAI Pro",
  description: "Expert career advice, job search tips, and professional development guides.",
};

const careerTips = [
  {
    title: "10 ATS Optimization Tips",
    description: "Learn how to optimize your resume for Applicant Tracking Systems",
    category: "Resume Writing",
  },
  {
    title: "Interview Preparation Guide",
    description: "Master the art of interview preparation with our comprehensive guide",
    category: "Interview Tips",
  },
  {
    title: "LinkedIn Profile Optimization",
    description: "Stand out on LinkedIn and attract more recruiters",
    category: "LinkedIn",
  },
  {
    title: "Freelance Success Strategies",
    description: "Build a profitable freelance career with these proven strategies",
    category: "Freelancing",
  },
  {
    title: "Career Growth Hacks",
    description: "Accelerate your career growth with these proven techniques",
    category: "Career Growth",
  },
  {
    title: "Job Search Best Practices",
    description: "Find your dream job faster with these job search strategies",
    category: "Job Search",
  },
];

export default function CareerTipsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Career Tips & Guides</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mb-12">
          Expert advice to help you succeed in your career and land your dream job.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careerTips.map((tip, index) => (
            <Link key={index} href="#">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition cursor-pointer h-full">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full">
                    {tip.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {tip.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional Resources */}
        <section className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold mb-8">Resources by Country</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">🇵🇰 Pakistan Jobs</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>Top Companies in Pakistan</li>
                <li>Pakistan Salary Guide 2024</li>
                <li>Jobs in Karachi, Islamabad, Lahore</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">🇮🇳 India Jobs</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>Top Tech Companies in India</li>
                <li>India Salary Guide 2024</li>
                <li>Jobs in Delhi, Mumbai, Bangalore</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
