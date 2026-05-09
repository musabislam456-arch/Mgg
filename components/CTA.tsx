"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-purple-600 to-pink-600 text-white overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Land Your Dream Job?
          </h2>

          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Join 1M+ job seekers who have successfully created professional resumes with ResumeAI Pro.
            Start building your ATS-optimized resume today!
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/builder"
              className="group px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
            >
              Start Building Free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition"
            >
              View Pricing
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
          >
            <div>
              <p className="text-3xl md:text-4xl font-bold">1M+</p>
              <p className="text-sm text-white/80">Resumes Created</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold">98%</p>
              <p className="text-sm text-white/80">ATS Pass Rate</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold">50+</p>
              <p className="text-sm text-white/80">Templates</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-bold">24/7</p>
              <p className="text-sm text-white/80">Support</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
