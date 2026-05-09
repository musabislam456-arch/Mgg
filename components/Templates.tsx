"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TemplateCategory } from "@/types";

const templates: Array<{
  name: string;
  category: TemplateCategory;
  description: string;
  color: string;
}> = [
  { name: "ATS Master", category: "ats", description: "Optimized for ATS systems", color: "from-blue-600 to-cyan-600" },
  { name: "Modern Pro", category: "modern", description: "Contemporary design", color: "from-purple-600 to-pink-600" },
  { name: "Minimalist", category: "minimal", description: "Clean and simple", color: "from-gray-700 to-gray-900" },
  { name: "Executive", category: "executive", description: "Professional elegance", color: "from-amber-600 to-orange-600" },
  { name: "Creative", category: "creative", description: "Stand out design", color: "from-green-600 to-teal-600" },
  { name: "Pakistani CV", category: "pakistani", description: "Localized format", color: "from-green-600 to-green-800" },
  { name: "Indian CV", category: "indian", description: "India-specific format", color: "from-orange-600 to-orange-800" },
  { name: "Freelancer", category: "freelancer", description: "Portfolio-focused", color: "from-red-600 to-pink-600" },
  { name: "Teacher Resume", category: "teacher", description: "Education focused", color: "from-yellow-600 to-amber-600" },
  { name: "Design Portfolio", category: "designer", description: "Showcase creativity", color: "from-pink-600 to-rose-600" },
  { name: "Tech Resume", category: "engineer", description: "Tech-optimized", color: "from-indigo-600 to-purple-600" },
  { name: "Student", category: "student", description: "Fresh graduate ready", color: "from-cyan-600 to-blue-600" },
];

export default function Templates() {
  return (
    <section id="templates" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">50+ Professional Templates</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Choose from our collection of ATS-friendly templates designed for different
            industries and career levels.
          </p>
        </motion.div>

        {/* Templates Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {templates.map((template, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group cursor-pointer"
            >
              <Link href={`/builder?template=${template.category}`}>
                <div
                  className={`aspect-square rounded-lg bg-gradient-to-br ${template.color} p-4 flex flex-col items-center justify-center text-white hover:shadow-xl transition-all duration-300 transform group-hover:scale-105`}
                >
                  <div className="text-center">
                    <h3 className="font-semibold text-sm md:text-base mb-1">{template.name}</h3>
                    <p className="text-xs opacity-80">{template.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Templates CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link
            href="/templates"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-xl transition"
          >
            Explore All Templates
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
