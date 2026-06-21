import { useParams, Link } from "react-router-dom";
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react";
import { useBlog, useBlogs } from "../../hooks/useSupabase";
import { formatDate } from "../../lib/utils";

export default function BlogPost() {
  const { slug } = useParams();
  const { data: blog, isLoading } = useBlog(slug || "");
  const { data: relatedBlogs } = useBlogs();

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blog post not found</h1>
        <Link to="/blog" className="text-blue-600 mt-4 inline-block">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/blog" className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Blog
      </Link>

      <article>
        <div className="aspect-[16/9] rounded-xl overflow-hidden mb-8">
          <img
            src={blog.featured_image || "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=1200"}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {formatDate(blog.published_at || blog.created_at)}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {blog.author_name || "Admin"}
          </span>
          <span className="text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded">
            {blog.category}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">{blog.title}</h1>

        <div
          className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300"
          dangerouslySetInnerHTML={{ __html: blog.content || "" }}
        />

        <div className="flex items-center gap-3 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
      </article>

      {/* Related Posts */}
      {relatedBlogs && relatedBlogs.length > 1 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedBlogs.filter((b) => b.id !== blog.id).slice(0, 2).map((b) => (
              <Link key={b.id} to={`/blog/${b.slug}`} className="group">
                <div className="flex gap-4">
                  <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden">
                    <img
                      src={b.featured_image || "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=200"}
                      alt={b.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {b.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{formatDate(b.published_at || b.created_at)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
