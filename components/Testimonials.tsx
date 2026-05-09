"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Software Engineer",
    location: "Pakistan",
    content:
      "ResumeAI Pro helped me land interviews at top tech companies. The ATS optimization feature is incredible!",
    rating: 5,
    avatar: "AH",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    location: "India",
    content:
      "The AI cover letter generator saved me so much time. I landed my dream job in just 2 weeks!",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Hassan Khan",
    role: "Freelancer",
    location: "Pakistan",
    content:
      "As a freelancer, I needed a resume that stands out. The creative templates and AI features are fantastic!",
    rating: 5,
    avatar: "HK",
  },
  {
    name: "Neha Gupta",
    role: "Fresher",
    location: "India",
    content:
      "Perfect for students! The free tier is amazing, and the premium features are absolutely worth it.",
    rating: 5,
    avatar: "NG",
  },
  {
    name: "Saad Ahmed",
    role: "HR Manager",
    location: "Pakistan",
    content:
      "We recommend ResumeAI Pro to all candidates. The ATS pass rate is impressive!",
    rating: 5,
    avatar: "SA",
  },
  {
    name: "Ananya Singh",
    role: "Designer",
    location: "India",
    content:
      "The design templates are gorgeous and the AI customization is perfect for creative professionals.",
    rating: 5,
    avatar: "AS",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32">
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
            Loved by 1M+ Job Seekers
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            See what users from Pakistan, India, and beyond are saying about ResumeAI Pro.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}, {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
