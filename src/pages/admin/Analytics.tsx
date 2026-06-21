import { useAnalytics } from "../../hooks/useSupabase";
import { formatCurrency, formatNumber } from "../../lib/utils";
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Eye } from "lucide-react";

export default function Analytics() {
  const { data: analytics } = useAnalytics(30);

  const totalSales = analytics?.reduce((sum, a) => sum + a.total_sales, 0) || 0;
  const totalOrders = analytics?.reduce((sum, a) => sum + a.total_orders, 0) || 0;
  const totalCustomers = analytics?.reduce((sum, a) => sum + a.total_customers, 0) || 0;
  const totalPageViews = analytics?.reduce((sum, a) => sum + a.page_views, 0) || 0;
  const avgAov = totalOrders > 0 ? totalSales / totalOrders : 0;

  const stats = [
    { label: "Total Sales", value: formatCurrency(totalSales), icon: DollarSign, trend: "+15.2%", up: true },
    { label: "Total Orders", value: formatNumber(totalOrders), icon: ShoppingCart, trend: "+8.7%", up: true },
    { label: "New Customers", value: formatNumber(totalCustomers), icon: Users, trend: "+12.3%", up: true },
    { label: "Page Views", value: formatNumber(totalPageViews), icon: Eye, trend: "-3.1%", up: false },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${stat.up ? "text-green-600" : "text-red-600"}`}>
                {stat.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Sales Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Sales Over Time</h2>
        <div className="h-80 flex items-end gap-1">
          {analytics?.map((a, i) => {
            const maxSales = Math.max(...(analytics.map((x) => x.total_sales) || [1]));
            const height = (a.total_sales / maxSales) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="w-full relative">
                  <div
                    className="bg-blue-600 rounded-t transition-all hover:bg-blue-700"
                    style={{ height: `${Math.max(height, 2)}%`, minHeight: "4px" }}
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    {formatCurrency(a.total_sales)}
                  </div>
                </div>
                <span className="text-[10px] text-gray-500 rotate-0">
                  {new Date(a.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Sales</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Orders</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Customers</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">AOV</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Page Views</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {analytics?.slice().reverse().map((a) => (
                <tr key={a.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                    {new Date(a.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-gray-900 dark:text-white">
                    {formatCurrency(a.total_sales)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-gray-600 dark:text-gray-400">
                    {a.total_orders}
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-gray-600 dark:text-gray-400">
                    {a.total_customers}
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-gray-600 dark:text-gray-400">
                    {formatCurrency(a.average_order_value)}
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-gray-600 dark:text-gray-400">
                    {formatNumber(a.page_views)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
