import { LucideIcon, QrCode, UtensilsCrossed, BarChart3, Box, Users } from "lucide-react";

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string; // Placeholder or path
  color: string;
}

export const features: Feature[] = [
  {
    id: "qr-menu",
    title: "Zero-Wait Ordering", // Was: Digital QR Menu
    description: "Empower guests with a seamless scan-and-order experience. Specific customization options, dietary filtering, and instant kitchen transmission. No app download required.",
    icon: QrCode,
    image: "/visuals/qr-menu.png",
    color: "#FFD700",
  },
  {
    id: "unified-orders",
    title: "Command All Channels", // Was: Unified Order Management
    description: "Aggregate Dine-in, Takeaway, and Delivery orders from Zomato, Swiggy, and Uber Eats into a single, chaos-free dashboard. Eliminate tablet clutter forever.",
    icon: UtensilsCrossed,
    image: "/visuals/unified-orders.png",
    color: "#FF5733", // Vibrant Orange-Red (High Contrast)
  },
  {
    id: "ai-analytics",
    title: "Predict Future Demand", // Was: AI-Powered Analytics
    description: "Real-time insights on sales, profit margins, and peak hours. Our AI predicts demand to help you prep smarter and reduce waste by up to 18%.",
    icon: BarChart3,
    image: "/visuals/analytics.png",
    color: "#00F0FF", // Updated to Electric
  },
  {
    id: "inventory",
    title: "Cut Waste by 18%", // Was: Smart Inventory
    description: "Track every gram. Automated stock deduction based on recipes, low-stock alerts, and predictive ordering to keep your kitchen running without interruptions.",
    icon: Box,
    image: "/visuals/inventory.png",
    color: "#F59E0B",
  },
  {
    id: "staff-floor",
    title: "Optimize Workforce", // Was: Staff & Floor
    description: "Optimize table turnover with dynamic floor plans. Manage staff shifts, performance, and payroll in one integrated system.",
    icon: Users,
    image: "/visuals/staff.png",
    color: "#3B82F6",
  },
];
