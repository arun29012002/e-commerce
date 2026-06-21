import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import { useBlogs } from "../../hooks/useSupabase";
import { formatDate } from "../../lib/utils";

export default function Blog() {
  const { data: blogs, isLoading } = useBlogs();

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-gray-200 dark:bg-gray-700 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Blog</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Discover the latest trends, tips, and stories from our team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs?.map((blog) => (
          <Link key={blog.id} to={`/blog/${blog.slug}`} className="group">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={blog.featured_image || "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=600"}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(blog.published_at || blog.created_at)}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {blog.author_name || "Admin"}
                  </span>
                </div>
                <span className="text-xs font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">
                  {blog.category}
                </span>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-3 group-hover:text-blue-600 transition-colors">
                  {blog.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">{blog.excerpt}</p>
                <div className="flex items-center gap-1 text-blue-600 mt-4 font-medium text-sm">
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
