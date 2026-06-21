import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SlidersHorizontal, Grid3X3, List, Star, ChevronDown } from "lucide-react";
import { useProducts, useCategories } from "../../hooks/useSupabase";
import { useCartStore } from "../../stores/useStore";
import { formatCurrency } from "../../lib/utils";
import { cn } from "../../lib/utils";

type SortOption = "featured" | "price-asc" | "price-desc" | "newest" | "rating";

export default function Shop() {
  const { category } = useParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const { data: products } = useProducts();
  const { data: categories } = useCategories();
  const addItem = useCartStore((s) => s.addItem);

  const currentCategory = categories?.find((c) => c.slug === category);

  let filteredProducts = products || [];

  if (category) {
    filteredProducts = filteredProducts.filter((p) =>
      p.category?.slug === category || p.category?.parent_id === currentCategory?.id
    );
  }

  if (selectedBrands.length > 0) {
    filteredProducts = filteredProducts.filter((p) => selectedBrands.includes(p.brand_id || ""));
  }

  filteredProducts = filteredProducts.filter(
    (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  switch (sortBy) {
    case "price-asc":
      filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
      break;
    case "newest":
      filteredProducts = [...filteredProducts].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      break;
    case "rating":
      filteredProducts = [...filteredProducts].sort((a, b) => b.rating_average - a.rating_average);
      break;
  }

  const brands = Array.from(new Map(products?.map((p) => [p.brand?.id, p.brand]).filter(Boolean)).values());

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-blue-600">Shop</Link>
        {category && (
          <>
            <span>/</span>
            <span className="text-gray-900 dark:text-white">{currentCategory?.name || category}</span>
          </>
        )}
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={cn(
          "w-64 shrink-0 transition-all",
          showFilters ? "block" : "hidden lg:block"
        )}>
          <div className="space-y-6">
            {/* Categories */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Categories</h3>
              <div className="space-y-2">
                <Link
                  to="/shop"
                  className={cn(
                    "block text-sm",
                    !category ? "text-blue-600 font-medium" : "text-gray-600 dark:text-gray-400 hover:text-blue-600"
                  )}
                >
                  All Products
                </Link>
                {categories?.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop/${cat.slug}`}
                    className={cn(
                      "block text-sm",
                      category === cat.slug
                        ? "text-blue-600 font-medium"
                        : "text-gray-600 dark:text-gray-400 hover:text-blue-600"
                    )}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Price Range</h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="5000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{formatCurrency(priceRange[0])}</span>
                  <span className="text-gray-600 dark:text-gray-400">{formatCurrency(priceRange[1])}</span>
                </div>
              </div>
            </div>

            {/* Brands */}
            {brands.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Brands</h3>
                <div className="space-y-2">
                  {brands.map((brand: any) => (
                    <label key={brand.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBrands([...selectedBrands, brand.id]);
                          } else {
                            setSelectedBrands(selectedBrands.filter((id) => id !== brand.id));
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <span className="text-sm text-gray-500">
                {filteredProducts.length} products
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none px-4 py-2 pr-8 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <div className="hidden sm:flex border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2",
                    viewMode === "grid" ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600" : "text-gray-400"
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-2",
                    viewMode === "list" ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600" : "text-gray-400"
                  )}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addItem} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <ProductListItem key={product.id} product={product} onAddToCart={addItem} />
              ))}
            </div>
          )}

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 dark:text-gray-400">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAddToCart }: { product: any; onAddToCart: any }) {
  const [imageError, setImageError] = useState(false);
  const imageUrl = product.images?.[0]?.url;

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden">
        <img
          src={!imageError && imageUrl ? imageUrl : "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=400"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImageError(true)}
        />
        {product.compare_at_price && (
          <span className="absolute top-2 left-2 px-2 py-1 bg-red-500 text-white text-xs font-medium rounded">Sale</span>
        )}
      </Link>
      <div className="p-4">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-gray-500">{product.rating_average} ({product.rating_count})</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(product.price)}</span>
            {product.compare_at_price && (
              <span className="text-sm text-gray-400 line-through">{formatCurrency(product.compare_at_price)}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductListItem({ product, onAddToCart }: { product: any; onAddToCart: any }) {
  const [imageError, setImageError] = useState(false);
  const imageUrl = product.images?.[0]?.url;

  return (
    <div className="flex gap-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.slug}`} className="w-32 h-32 shrink-0 rounded-lg overflow-hidden">
        <img
          src={!imageError && imageUrl ? imageUrl : "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=200"}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      </Link>
      <div className="flex-1">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{product.short_description}</p>
        <div className="flex items-center gap-1 mt-2">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm text-gray-500">{product.rating_average} ({product.rating_count} reviews)</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(product.price)}</span>
            {product.compare_at_price && (
              <span className="text-gray-400 line-through">{formatCurrency(product.compare_at_price)}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
