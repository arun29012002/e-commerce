import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePage } from "../../hooks/useSupabase";

export default function PageView() {
  const { slug } = useParams();
  const { data: page, isLoading } = usePage(slug || "");

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Page not found</h1>
        <Link to="/" className="text-blue-600 mt-4 inline-block">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">{page.title}</h1>

      <div
        className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300"
        dangerouslySetInnerHTML={{ __html: page.content || "" }}
      />
    </div>
  );
}
