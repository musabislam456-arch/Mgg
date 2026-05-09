"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  FileText,
  Download,
  Zap,
  Shield,
  Smartphone,
  Brain,
  Trash2,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Resume Generator",
    description: "Let AI create your professional resume content in seconds.",
  },
  {
    icon: Sparkles,
    title: "AI Cover Letter",
    description: "Generate compelling cover letters tailored to job descriptions.",
  },
  {
    icon: Zap,
    title: "ATS Optimization",
    description: "Ensure your resume passes through Applicant Tracking Systems.",
  },
  {
    icon: Shield,
    title: "Resume Score",
    description: "Get instant feedback on your resume with detailed improvements.",
  },
  {
    icon: Download,
    title: "Multiple Exports",
    description: "Export as PDF, DOCX, TXT, JSON, or HTML instantly.",
  },
  {
    icon: FileText,
    title: "50+ Templates",
    description: "Choose from professionally designed ATS-friendly templates.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "Build your resume on the go with our mobile-first interface.",
  },
  {
    icon: Trash2,
    title: "AI Resume Cleaner",
    description: "Remove spam and improve your resume quality with AI.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Features, Built for You
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Everything you need to create a professional, ATS-optimized resume that gets
            noticed by employers.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
