import { useState } from "react";
import { Plus, Tag, Copy, Check, Calendar, Percent, DollarSign } from "lucide-react";
import { useCoupons } from "../../hooks/useSupabase";
import { formatCurrency, formatDate } from "../../lib/utils";
import { cn } from "../../lib/utils";

export default function Coupons() {
  const { data: coupons, isLoading } = useCoupons();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getDiscountLabel = (coupon: any) => {
    switch (coupon.discount_type) {
      case "percentage":
        return `${coupon.discount_value}% off`;
      case "fixed_amount":
        return `${formatCurrency(coupon.discount_value)} off`;
      case "free_shipping":
        return "Free Shipping";
      default:
        return `${coupon.discount_value} off`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Coupons</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse h-48 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          ))
        ) : coupons?.map((coupon) => (
          <div
            key={coupon.id}
            className={cn(
              "bg-white dark:bg-gray-800 rounded-xl border p-6 transition-shadow hover:shadow-lg",
              coupon.is_active
                ? "border-gray-200 dark:border-gray-700"
                : "border-gray-200 dark:border-gray-700 opacity-60"
            )}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Tag className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{coupon.code}</h3>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    coupon.is_active
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30"
                      : "bg-gray-100 text-gray-700 dark:bg-gray-700"
                  )}>
                    {coupon.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleCopy(coupon.code)}
                className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
              >
                {copiedCode === coupon.code ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                {coupon.discount_type === "percentage" ? (
                  <Percent className="w-4 h-4 text-gray-400" />
                ) : (
                  <DollarSign className="w-4 h-4 text-gray-400" />
                )}
                <span className="font-medium text-gray-900 dark:text-white">{getDiscountLabel(coupon)}</span>
              </div>

              {coupon.description && (
                <p className="text-sm text-gray-500">{coupon.description}</p>
              )}

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                {coupon.expires_at ? (
                  <span>Expires {formatDate(coupon.expires_at)}</span>
                ) : (
                  <span>No expiration</span>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Usage</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {coupon.usage_count} / {coupon.usage_limit || "Unlimited"}
                  </span>
                </div>
                {coupon.min_purchase_amount > 0 && (
                  <p className="text-xs text-gray-500 mt-1">
                    Min. purchase: {formatCurrency(coupon.min_purchase_amount)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Create Coupon</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Code</label>
                <input
                  type="text"
                  placeholder="SUMMER2024"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Discount Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="percentage">Percentage</option>
                  <option value="fixed_amount">Fixed Amount</option>
                  <option value="free_shipping">Free Shipping</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Discount Value</label>
                <input
                  type="number"
                  placeholder="20"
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
