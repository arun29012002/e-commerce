import { useDashboardStats, useAnalytics, useOrders, useProducts, useCustomers } from "../../hooks/useSupabase";
import { formatCurrency, formatNumber } from "../../lib/utils";
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { data: stats } = useDashboardStats();
  const { data: analytics } = useAnalytics(7);
  const { data: recentOrders } = useOrders();
  const { data: products } = useProducts();
  const { data: customers } = useCustomers();

  const chartData = analytics?.map((a) => ({
    date: new Date(a.date).toLocaleDateString("en-US", { weekday: "short" }),
    sales: a.total_sales,
    orders: a.total_orders,
  })) || [];

  const statCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(stats?.totalRevenue || 0),
      icon: DollarSign,
      trend: "+12.5%",
      trendUp: true,
      color: "blue",
    },
    {
      title: "Total Orders",
      value: formatNumber(stats?.totalOrders || 0),
      icon: ShoppingBag,
      trend: "+8.2%",
      trendUp: true,
      color: "green",
    },
    {
      title: "Total Customers",
      value: formatNumber(stats?.totalCustomers || 0),
      icon: Users,
      trend: "+15.3%",
      trendUp: true,
      color: "purple",
    },
    {
      title: "Products",
      value: formatNumber(stats?.totalProducts || 0),
      icon: Package,
      trend: "-2.1%",
      trendUp: false,
      color: "orange",
    },
  ];

  const colorClasses: Record<string, { bg: string; text: string; light: string }> = {
    blue: { bg: "bg-blue-600", text: "text-blue-600", light: "bg-blue-50 dark:bg-blue-900/20" },
    green: { bg: "bg-green-600", text: "text-green-600", light: "bg-green-50 dark:bg-green-900/20" },
    purple: { bg: "bg-purple-600", text: "text-purple-600", light: "bg-purple-50 dark:bg-purple-900/20" },
    orange: { bg: "bg-orange-600", text: "text-orange-600", light: "bg-orange-50 dark:bg-orange-900/20" },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const colors = colorClasses[stat.color];
          return (
            <div key={stat.title} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${colors.light} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm ${stat.trendUp ? "text-green-600" : "text-red-600"}`}>
                  {stat.trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.trend}
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Sales Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Sales Overview</h2>
          <div className="h-64 flex items-end gap-2">
            {chartData.map((d, i) => {
              const maxSales = Math.max(...chartData.map((x) => x.sales), 1);
              const height = (d.sales / maxSales) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative group">
                    <div
                      className="bg-blue-600 rounded-t-lg transition-all hover:bg-blue-700"
                      style={{ height: `${Math.max(height, 5)}%`, minHeight: "20px" }}
                    />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {formatCurrency(d.sales)}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{d.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Products</h2>
          <div className="space-y-4">
            {products?.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center gap-3">
                <img
                  src={product.images?.[0]?.url || "https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=100"}
                  alt={product.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sales_count} sold</p>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {formatCurrency(product.price)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders & New Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders?.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{order.order_number}</p>
                  <p className="text-xs text-gray-500">{order.customer?.email || "Guest"}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.total)}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    order.status === "delivered" ? "bg-green-100 text-green-700" :
                    order.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                    order.status === "processing" ? "bg-blue-100 text-blue-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">New Customers</h2>
            <Link to="/admin/customers" className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {customers?.slice(0, 5).map((customer) => (
              <div key={customer.id} className="flex items-center gap-3 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-medium text-sm">
                    {(customer.first_name?.[0] || customer.email[0]).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {customer.first_name} {customer.last_name}
                  </p>
                  <p className="text-xs text-gray-500">{customer.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatCurrency(customer.total_spent)}
                  </p>
                  <p className="text-xs text-gray-500">{customer.total_orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      {stats && stats.pendingOrders > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0" />
          <div>
            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              You have {stats.pendingOrders} pending orders requiring attention
            </p>
            <Link to="/admin/orders" className="text-sm text-yellow-700 dark:text-yellow-300 hover:underline mt-1 inline-block">
              Review Orders
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
