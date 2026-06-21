import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Eye, Globe, FileText } from "lucide-react";
import { usePages } from "../../hooks/useSupabase";
import { formatDate } from "../../lib/utils";
import { cn } from "../../lib/utils";

export default function Pages() {
  const { data: pages, isLoading } = usePages();
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pages</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Page
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse h-48 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          ))
        ) : pages?.map((page) => (
          <div
            key={page.id}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <span className={cn(
                "px-2 py-1 text-xs font-medium rounded-full",
                page.is_published
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30"
                  : "bg-gray-100 text-gray-700 dark:bg-gray-700"
              )}>
                {page.is_published ? "Published" : "Draft"}
              </span>
            </div>

            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{page.title}</h3>
            <p className="text-sm text-gray-500 mb-1">/{page.slug}</p>
            <p className="text-xs text-gray-400 mb-4">{page.excerpt || "No excerpt"}</p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className="text-xs text-gray-500">{formatDate(page.updated_at)}</span>
              <div className="flex items-center gap-2">
                <Link
                  to={`/pages/${page.slug}`}
                  className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                  target="_blank"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Create Page</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Slug</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
