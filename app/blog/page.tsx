import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | ResumeAI Pro",
  description: "Read our latest articles on resume writing, job hunting, and career growth.",
  keywords: [
    "resume tips",
    "job search",
    "career growth",
    "interview tips",
    "linkedin",
  ],
};

const blogPosts = [
  {
    slug: "ats-optimization-tips",
    title: "10 ATS Optimization Tips to Land More Interviews",
    excerpt:
      "Learn the secrets to making your resume ATS-friendly and increase your chances of getting interviews.",
    category: "ATS Tips",
    date: "2024-05-01",
    readingTime: 5,
  },
  {
    slug: "freelancer-resume",
    title: "How to Build a Winning Fiverr Resume",
    excerpt:
      "Stand out on Fiverr with a professional resume that showcases your portfolio and experience.",
    category: "Freelancing",
    date: "2024-05-02",
    readingTime: 6,
  },
  {
    slug: "pakistan-jobs-2024",
    title: "Top Job Opportunities in Pakistan 2024",
    excerpt:
      "Discover the hottest job openings in Pakistan and how to land your dream position.",
    category: "Pakistan Jobs",
    date: "2024-05-03",
    readingTime: 8,
  },
  {
    slug: "interview-preparation",
    title: "Ultimate Guide to Interview Preparation",
    excerpt:
      "Master your interview skills with our comprehensive preparation guide and tips.",
    category: "Interview Tips",
    date: "2024-05-04",
    readingTime: 10,
  },
  {
    slug: "linkedin-optimization",
    title: "Optimize Your LinkedIn Profile for Success",
    excerpt:
      "Make your LinkedIn profile stand out to recruiters and land more job opportunities.",
    category: "LinkedIn",
    date: "2024-05-05",
    readingTime: 7,
  },
  {
    slug: "career-growth",
    title: "5 Strategies for Rapid Career Growth",
    excerpt:
      "Accelerate your career with proven strategies used by top professionals.",
    category: "Career Growth",
    date: "2024-05-06",
    readingTime: 9,
  },
  {
    slug: "india-jobs",
    title: "Best Job Boards in India for Finding Opportunities",
    excerpt:
      "Discover the top job boards where Indian professionals find their next opportunity.",
    category: "India Jobs",
    date: "2024-05-07",
    readingTime: 6,
  },
  {
    slug: "fiverr-success",
    title: "How to Succeed on Fiverr: A Complete Guide",
    excerpt:
      "Build a profitable freelance career on Fiverr with these proven strategies.",
    category: "Fiverr",
    date: "2024-05-08",
    readingTime: 12,
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Career Tips & Resources</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-12">
            Read our latest articles on resume writing, job hunting, and career growth.
          </p>

          {/* Blog Grid */}
          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition cursor-pointer">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {post.readingTime} min read
                        </span>
                      </div>
                      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white hover:text-purple-600 transition">
                        {post.title}
                      </h2>
                    </div>
                    <time className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {new Date(post.date).toLocaleDateString()}
                    </time>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400">
                    {post.excerpt}
                  </p>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
