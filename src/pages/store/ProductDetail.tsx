import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, Heart, Share2, Truck, Shield, RotateCcw, ChevronRight } from "lucide-react";
import { useProduct, useProducts, useReviews } from "../../hooks/useSupabase";
import { useCartStore } from "../../stores/useStore";
import { formatCurrency } from "../../lib/utils";

export default function ProductDetail() {
  const { slug } = useParams();
  const { data: product, isLoading } = useProduct(slug || "");
  const { data: relatedProducts } = useProducts({ category: product?.category_id || undefined, limit: 4 });
  const { data: reviews } = useReviews(product?.id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews" | "shipping">("description");
  const addItem = useCartStore((s) => s.addItem);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product not found</h1>
        <Link to="/shop" className="text-blue-600 mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }

  const images = product.images || [];
  const variants = product.variants || [];
  const currentPrice = selectedVariant
    ? variants.find((v) => v.id === selectedVariant)?.price || product.price
    : product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/shop" className="hover:text-blue-600">Shop</Link>
        <ChevronRight className="w-4 h-4" />
        {product.category && (
          <>
            <Link to={`/shop/${product.category.slug}`} className="hover:text-blue-600">{product.category.name}</Link>
            <ChevronRight className="w-4 h-4" />
          </>
        )}
        <span className="text-gray-900 dark:text-white">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-4">
            <img
              src={images[selectedImage]?.url || "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=800"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 ${
                    selectedImage === index ? "border-blue-600" : "border-transparent"
                  }`}
                >
                  <img src={img.url} alt={img.alt_text || ""} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {product.brand && (
            <Link to={`/shop?brand=${product.brand.slug}`} className="text-sm text-blue-600 hover:underline">
              {product.brand.name}
            </Link>
          )}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-1">{product.name}</h1>

          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.round(product.rating_average)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">{product.rating_average} ({product.rating_count} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(currentPrice)}</span>
            {product.compare_at_price && (
              <span className="text-xl text-gray-400 line-through">{formatCurrency(product.compare_at_price)}</span>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-300 mt-4">{product.short_description}</p>

          {/* Variants */}
          {variants.length > 0 && (
            <div className="mt-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">Select Variant</h3>
              <div className="flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant.id)}
                    className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-colors ${
                      selectedVariant === variant.id
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600"
                        : "border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {variant.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 font-medium text-gray-900 dark:text-white min-w-[3rem] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => addItem(product, selectedVariant, quantity)}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add to Cart
            </button>
            <button className="p-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mt-8 py-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600 dark:text-gray-400">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {(["description", "reviews", "shipping"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-medium capitalize border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="py-8">
          {activeTab === "description" && (
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-300">{product.description}</p>
              {product.attributes && Object.keys(product.attributes).length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Specifications</h3>
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.attributes).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                        <dt className="text-gray-500 dark:text-gray-400 capitalize">{key}</dt>
                        <dd className="font-medium text-gray-900 dark:text-white">{String(value)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          )}
          {activeTab === "reviews" && (
            <div>
              <div className="flex items-center gap-8 mb-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-gray-900 dark:text-white">{product.rating_average}</div>
                  <div className="flex items-center gap-1 mt-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.round(product.rating_average) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{product.rating_count} reviews</p>
                </div>
              </div>
              <div className="space-y-6">
                {reviews?.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium">{review.customer_name?.[0] || "A"}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{review.customer_name || "Anonymous"}</p>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {review.is_verified_purchase && (
                        <span className="ml-auto text-xs text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-white mt-2">{review.title}</h4>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">{review.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "shipping" && (
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>We offer the following shipping options:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Free Standard Shipping:</strong> 5-7 business days (orders over $50)</li>
                <li><strong>Standard Shipping:</strong> 5-7 business days - $5.99</li>
                <li><strong>Express Shipping:</strong> 2-3 business days - $12.99</li>
                <li><strong>Next Day Delivery:</strong> 1 business day - $24.99</li>
              </ul>
              <p className="mt-4">All orders are processed within 1-2 business days. Tracking information will be sent via email once your order ships.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="group">
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 mb-3">
                  <img
                    src={p.images?.[0]?.url || "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=400"}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="font-medium text-gray-900 dark:text-white text-sm group-hover:text-blue-600 transition-colors">
                  {p.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{formatCurrency(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
