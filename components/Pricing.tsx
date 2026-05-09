"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Perfect to get started",
    features: [
      { name: "50 free AI credits daily", included: true },
      { name: "5 resume templates", included: true },
      { name: "PDF export", included: true },
      { name: "Basic resume builder", included: true },
      { name: "Email support", included: false },
      { name: "Premium templates", included: false },
      { name: "Unlimited exports", included: false },
      { name: "Cloud backup", included: false },
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    description: "For job seekers",
    features: [
      { name: "Unlimited AI credits", included: true },
      { name: "50+ premium templates", included: true },
      { name: "All export formats", included: true },
      { name: "Advanced resume builder", included: true },
      { name: "Priority email support", included: true },
      { name: "Cloud backup & sync", included: true },
      { name: "Resume history", included: true },
      { name: "Custom domains", included: false },
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Business",
    monthlyPrice: 29.99,
    yearlyPrice: 299.99,
    description: "For teams & agencies",
    features: [
      { name: "Unlimited AI credits", included: true },
      { name: "All 50+ templates", included: true },
      { name: "All export formats", included: true },
      { name: "Team management", included: true },
      { name: "24/7 priority support", included: true },
      { name: "Advanced analytics", included: true },
      { name: "API access", included: true },
      { name: "Custom branding", included: true },
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Choose the plan that fits your needs. Always flexible, no hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-medium ${!isAnnual ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`w-14 h-7 rounded-full transition-all ${
                isAnnual
                  ? "bg-purple-600"
                  : "bg-gray-300 dark:bg-gray-700"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white transition-all ${
                  isAnnual ? "translate-x-7" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
              Yearly
              <span className="ml-2 text-xs text-green-600">Save 17%</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-xl overflow-hidden transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white scale-105 shadow-2xl"
                  : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg"
              }`}
            >
              <div className="p-8">
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="mb-4 inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                {/* Plan Name & Description */}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.popular ? "text-white/80" : "text-gray-600 dark:text-gray-400"}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-5xl font-bold">
                    ${isAnnual ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  {plan.monthlyPrice > 0 && (
                    <span className={`text-sm ${plan.popular ? "text-white/80" : "text-gray-600 dark:text-gray-400"}`}>
                      /{isAnnual ? "year" : "month"}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  href={plan.name === "Business" ? "/contact" : "/builder"}
                  className={`block text-center py-3 px-6 rounded-lg font-semibold mb-8 transition-all ${
                    plan.popular
                      ? "bg-white text-purple-600 hover:shadow-lg"
                      : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg"
                  }`}
                >
                  {plan.cta}
                </Link>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check
                          size={20}
                          className={plan.popular ? "text-white" : "text-green-600"}
                        />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-400 dark:border-gray-600" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included
                            ? ""
                            : plan.popular
                            ? "text-white/60"
                            : "text-gray-500 dark:text-gray-500"
                        }`}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
