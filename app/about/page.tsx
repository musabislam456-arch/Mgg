import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | ResumeAI Pro",
  description: "Learn about ResumeAI Pro and our mission to help job seekers worldwide.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">About ResumeAI Pro</h1>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
            We believe everyone deserves a chance to land their dream job. ResumeAI Pro was created to democratize
            access to professional resume writing tools and AI-powered career assistance.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Our mission is to help millions of job seekers in Pakistan, India, and worldwide create compelling,
            ATS-optimized resumes that get noticed by employers.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex gap-3">
              <span className="text-purple-600 font-bold">✓</span>
              <span>AI-powered resume generation and optimization</span>
            </li>
            <li className="flex gap-3">
              <span className="text-purple-600 font-bold">✓</span>
              <span>50+ professional, ATS-friendly templates</span>
            </li>
            <li className="flex gap-3">
              <span className="text-purple-600 font-bold">✓</span>
              <span>Cover letter generation with AI</span>
            </li>
            <li className="flex gap-3">
              <span className="text-purple-600 font-bold">✓</span>
              <span>Resume scoring and improvement suggestions</span>
            </li>
            <li className="flex gap-3">
              <span className="text-purple-600 font-bold">✓</span>
              <span>Multiple export formats (PDF, DOCX, etc.)</span>
            </li>
            <li className="flex gap-3">
              <span className="text-purple-600 font-bold">✓</span>
              <span>Career tips and interview preparation guides</span>
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Made by</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            ResumeAI Pro is created and maintained by <strong>Musab Bin Umair</strong>, a passionate developer
            and career coach dedicated to helping professionals succeed.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            <a href="mailto:ketnot786@gmail.com" className="text-purple-600 hover:text-purple-700 font-semibold">
              Get in touch →
            </a>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Over 1 million job seekers have already used ResumeAI Pro to land their dream jobs.
            Join them today and start building your professional resume!
          </p>
        </section>
      </div>
    </div>
  );
}
