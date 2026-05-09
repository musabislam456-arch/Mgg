import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | ResumeAI Pro",
  description: "Our privacy policy explaining how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Last updated: May 2024
        </p>

        <div className="space-y-8 text-gray-700 dark:text-gray-300">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p>
              ResumeAI Pro ("we", "us", or "our") operates as a privacy-conscious resume builder.
              This Privacy Policy explains how we collect, use, disclose, and otherwise handle your
              information when you use our website and services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <p className="mb-3">We may collect information about you in a variety of ways:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Account registration information (name, email, password)</li>
              <li>Resume and profile information</li>
              <li>Usage data and analytics</li>
              <li>Device information</li>
              <li>Communication preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>To provide and improve our services</li>
              <li>To personalize your experience</li>
              <li>To send promotional communications (with consent)</li>
              <li>To analyze usage patterns and trends</li>
              <li>To ensure security and prevent fraud</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
            <p>
              We implement security measures designed to protect your personal information.
              However, no security system is completely secure, and we cannot guarantee
              absolute security of your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
            <p>
              We use third-party services (Firebase, Groq, Google Gemini) for various purposes.
              These services have their own privacy policies, and we encourage you to review them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
            <p>
              You have the right to access, update, or delete your personal information at any time.
              To exercise these rights, please contact us at ketnot786@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              <a href="mailto:ketnot786@gmail.com" className="text-purple-600 hover:text-purple-700 font-semibold">
                ketnot786@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
