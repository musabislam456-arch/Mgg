"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm dark:bg-black/80" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white">
            ✨
          </div>
          <span className="hidden sm:inline">ResumeAI Pro</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm hover:text-purple-600 transition">
            Features
          </Link>
          <Link href="#pricing" className="text-sm hover:text-purple-600 transition">
            Pricing
          </Link>
          <Link href="/blog" className="text-sm hover:text-purple-600 transition">
            Blog
          </Link>
          <Link href="/templates" className="text-sm hover:text-purple-600 transition">
            Templates
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium hover:text-purple-600 transition"
          >
            Login
          </Link>
          <Link
            href="/builder"
            className="px-6 py-2 text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition"
          >
            Start Free
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800"
        >
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link href="#features" className="block py-2 hover:text-purple-600">
              Features
            </Link>
            <Link href="#pricing" className="block py-2 hover:text-purple-600">
              Pricing
            </Link>
            <Link href="/blog" className="block py-2 hover:text-purple-600">
              Blog
            </Link>
            <Link href="/templates" className="block py-2 hover:text-purple-600">
              Templates
            </Link>
            <Link href="/login" className="block py-2 hover:text-purple-600">
              Login
            </Link>
            <Link
              href="/builder"
              className="block w-full px-6 py-2 text-center font-medium bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg"
            >
              Start Free
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
