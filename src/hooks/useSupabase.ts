import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import type {
  Product,
  Category,
  Brand,
  Order,
  Customer,
  Coupon,
  Review,
  Page,
  Blog,
  Menu,
  Notification,
  Analytics,
} from "../lib/supabase";

const STORE_ID = "main-store";

// Products
export function useProducts(options?: { category?: string; featured?: boolean; limit?: number }) {
  return useQuery({
    queryKey: ["products", options],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*, category:categories(*), brand:brands(*), images:product_images(*), variants:product_variants(*)")
        .eq("status", "active");

      if (options?.category) {
        query = query.eq("category_id", options.category);
      }
      if (options?.featured) {
        query = query.eq("is_featured", true);
      }
      if (options?.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Product[];
    },
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*, category:categories(*), brand:brands(*), images:product_images(*), variants:product_variants(*), reviews:reviews(*)")
        .eq("slug", slug)
        .single();
      if (error) throw error;
      return data as Product;
    },
  });
}

// Categories
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");
      if (error) throw error;
      return data as Category[];
    },
  });
}

// Brands
export function useBrands() {
  return useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      const { data, error } = await supabase.from("brands").select("*").eq("is_active", true);
      if (error) throw error;
      return data as Brand[];
    },
  });
}

// Orders
export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*, items:order_items(*), customer:customers(*)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Order[];
    },
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*, items:order_items(*), customer:customers(*)")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as Order;
    },
  });
}

// Customers
export function useCustomers() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: async () => {
      const { data, error } = await supabase.from("customers").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as Customer[];
    },
  });
}

// Coupons
export function useCoupons() {
  return useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const { data, error } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as Coupon[];
    },
  });
}

// Reviews
export function useReviews(productId?: string) {
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      let query = supabase.from("reviews").select("*").eq("is_approved", true);
      if (productId) query = query.eq("product_id", productId);
      const { data, error } = await query.order("created_at", { ascending: false });
      if (error) throw error;
      return data as Review[];
    },
  });
}

// Pages
export function usePages() {
  return useQuery({
    queryKey: ["pages"],
    queryFn: async () => {
      const { data, error } = await supabase.from("pages").select("*").eq("is_published", true);
      if (error) throw error;
      return data as Page[];
    },
  });
}

export function usePage(slug: string) {
  return useQuery({
    queryKey: ["page", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("pages").select("*").eq("slug", slug).single();
      if (error) throw error;
      return data as Page;
    },
  });
}

// Blogs
export function useBlogs() {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data as Blog[];
    },
  });
}

export function useBlog(slug: string) {
  return useQuery({
    queryKey: ["blog", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).single();
      if (error) throw error;
      return data as Blog;
    },
  });
}

// Menus
export function useMenus() {
  return useQuery({
    queryKey: ["menus"],
    queryFn: async () => {
      const { data, error } = await supabase.from("menus").select("*").eq("is_active", true);
      if (error) throw error;
      return data as Menu[];
    },
  });
}

// Notifications
export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data as Notification[];
    },
  });
}

// Analytics
export function useAnalytics(days = 7) {
  return useQuery({
    queryKey: ["analytics", days],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("analytics")
        .select("*")
        .order("date", { ascending: true })
        .limit(days);
      if (error) throw error;
      return data as Analytics[];
    },
  });
}

// Dashboard stats
export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const { data: orders, error: ordersError } = await supabase.from("orders").select("total, status");
      if (ordersError) throw ordersError;

      const { data: customers, error: customersError } = await supabase.from("customers").select("id");
      if (customersError) throw customersError;

      const { data: products, error: productsError } = await supabase.from("products").select("id, status");
      if (productsError) throw productsError;

      const totalRevenue = orders?.reduce((sum, o) => sum + (o.total || 0), 0) || 0;
      const totalOrders = orders?.length || 0;
      const totalCustomers = customers?.length || 0;
      const totalProducts = products?.filter((p) => p.status === "active").length || 0;
      const pendingOrders = orders?.filter((o) => o.status === "pending").length || 0;

      return { totalRevenue, totalOrders, totalCustomers, totalProducts, pendingOrders };
    },
  });
}

// Mutations
export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (product: Partial<Product>) => {
      const { data, error } = await supabase.from("products").insert(product).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string } & Partial<Product>) => {
      const { data, error } = await supabase.from("products").update(updates).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { data, error } = await supabase.from("orders").update({ status }).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
  });
}
