// =============================
// STAT CARDS
// =============================
export interface StatItem {
  id: number;
  label: string;
  value: string;
  helperText: string;
  trend: "up" | "down";
  icon: string;      // image path or icon name
  iconBg: string;
}

// =============================
// SALES CHART
// =============================
export interface SalePoint {
  id: number;
  label: string;
  value: number;
}

// =============================
// DEALS TABLE
// =============================
export interface Deal {
  id: number;
  productName: string;
  customerName: string;
  location: string;
  dateTime: string;
  piece: number;
  amount: number;
  status: "Delivered" | "Pending" | "Rejected";
  image: string; // image URL path
}

// =============================
// REVENUE CHART
// =============================
export interface RevenuePoint {
  id: number;
  label: string;
  sales: number;
  profit: number;
}

// =============================
// CUSTOMERS WIDGET
// =============================
export interface CustomersData {
  newCustomers: number;
  repeatedCustomers: number;
  circlePoints: number[];
}

// =============================
// FEATURED PRODUCT CARD
// =============================
export interface FeaturedProduct {
  name: string;
  price: number;
  images: string[]; // list of product images
}

// =============================
// SALES ANALYTICS WIDGET
// =============================
export interface SalesAnalyticsPoint {
  year: number;
  sales: number;
  profit: number;
}

// =============================
// ROOT JSON TYPE
// =============================
export interface DashboardData {
  stats: StatItem[];
  sales: SalePoint[];
  deals: Deal[];
  revenue: RevenuePoint[];
  customers: CustomersData;
  featuredProduct: FeaturedProduct;
  salesAnalytics: SalesAnalyticsPoint[];
}




