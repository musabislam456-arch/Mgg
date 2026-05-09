"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    slug: "ats-optimization-tips",
    title: "10 ATS Optimization Tips to Land More Interviews",
    excerpt:
      "Learn the secrets to making your resume ATS-friendly and increase your chances of getting interviews.",
    category: "ATS Tips",
    readingTime: 5,
    thumbnail: "📄",
  },
  {
    slug: "freelancer-resume",
    title: "How to Build a Winning Fiverr Resume",
    excerpt:
      "Stand out on Fiverr with a professional resume that showcases your portfolio and experience.",
    category: "Freelancing",
    readingTime: 6,
    thumbnail: "💼",
  },
  {
    slug: "pakistan-jobs-2024",
    title: "Top Job Opportunities in Pakistan 2024",
    excerpt:
      "Discover the hottest job openings in Pakistan and how to land your dream position.",
    category: "Pakistan Jobs",
    readingTime: 8,
    thumbnail: "🇵🇰",
  },
  {
    slug: "interview-preparation",
    title: "Ultimate Guide to Interview Preparation",
    excerpt:
      "Master your interview skills with our comprehensive preparation guide and tips.",
    category: "Interview Tips",
    readingTime: 10,
    thumbnail: "🎯",
  },
  {
    slug: "linkedin-optimization",
    title: "Optimize Your LinkedIn Profile for Success",
    excerpt:
      "Make your LinkedIn profile stand out to recruiters and land more job opportunities.",
    category: "LinkedIn",
    readingTime: 7,
    thumbnail: "💻",
  },
  {
    slug: "career-growth",
    title: "5 Strategies for Rapid Career Growth",
    excerpt:
      "Accelerate your career with proven strategies used by top professionals.",
    category: "Career Growth",
    readingTime: 9,
    thumbnail: "📈",
  },
];

export default function BlogPreview() {
  return (
    <section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Career Tips</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Stay ahead with our latest articles on resume writing, job hunting, and career growth.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
            >
              <Link href={`/blog/${post.slug}`}>
                {/* Thumbnail */}
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
                  {post.thumbnail}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {post.readingTime} min read
                    </span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center text-purple-600 font-semibold text-sm group-hover:gap-2 transition-all">
                    Read More
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/blog"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-xl transition"
          >
            View All Articles
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
