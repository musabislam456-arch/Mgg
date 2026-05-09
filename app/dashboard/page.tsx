import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | ResumeAI Pro",
  description: "Manage your resumes, view your resume history, and track your credits.",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
              Resumes
            </h3>
            <p className="text-4xl font-bold">0</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
              AI Credits
            </h3>
            <p className="text-4xl font-bold">50</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
              Subscription
            </h3>
            <p className="text-4xl font-bold">Free</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">Recent Resumes</h2>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            No resumes yet. Start building your first resume!
          </p>
        </div>
      </div>
    </div>
  );
}
