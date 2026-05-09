"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Is ResumeAI Pro really free?",
    answer:
      "Yes! You can use ResumeAI Pro for free with 50 daily AI credits. The free plan includes basic templates and PDF export. Premium plans unlock unlimited AI credits and advanced features.",
  },
  {
    question: "Will my resume pass ATS systems?",
    answer:
      "Absolutely! Our templates are specifically designed to be ATS-friendly. We also provide an ATS Optimization feature that analyzes your resume and suggests improvements.",
  },
  {
    question: "Can I export my resume in different formats?",
    answer:
      "Yes! Free users can export as PDF, while Premium users can export as PDF, DOCX, TXT, JSON, and HTML formats.",
  },
  {
    question: "Is my data secure with Firebase?",
    answer:
      "Yes, we use Google Firebase for secure cloud storage. All data is encrypted and follows industry standards for data protection.",
  },
  {
    question: "Can I use ResumeAI Pro without signing up?",
    answer:
      "Yes! You can start building your resume immediately without signing up. Signing up lets you save, backup, and access advanced features.",
  },
  {
    question: "How do AI credits work?",
    answer:
      "Free users get 50 AI credits daily for features like AI Summary, Cover Letter Generation, and Experience Rewriting. Premium users have unlimited credits.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Got questions? We have answers!
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                <span className="text-left font-semibold text-gray-900 dark:text-white">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="flex-shrink-0 text-purple-600" />
                ) : (
                  <Plus className="flex-shrink-0 text-gray-600 dark:text-gray-400" />
                )}
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800"
                >
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
