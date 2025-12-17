import { 
  QrCode, 
  UtensilsCrossed, 
  Box, 
  ShoppingCart, 
  Calculator, 
  BrainCircuit, 
  BarChart3, 
  Building2, 
  Store, 
  ChefHat, 
  Phone, 
  Info,
  FileText,
  HelpCircle,
  Code2
} from "lucide-react";

export interface NavItem {
  title: string;
  description?: string;
  href: string;
  icon?: any;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAVIGATION_DATA: Record<string, NavSection[]> = {
  products: [
    {
      title: "Front of House",
      items: [
        {
          title: "Smart QR Menu",
          description: "Zero-wait contactless ordering & payments.",
          href: "/products/qr-menu",
          icon: QrCode
        },
        {
          title: "Unified POS Integrations",
          description: "Aggregate UberEats, Zomato & Swiggy.",
          href: "/products/unified-pos",
          icon: UtensilsCrossed
        }
      ]
    },
    {
      title: "Back of House",
      items: [
        {
          title: "Inventory Management",
          description: "Real-time tracking & waste control.",
          href: "/products/inventory",
          icon: Box
        },
        {
          title: "Stock & Procurement",
          description: "Automated purchasing & supplier management.",
          href: "/products/stock-procurement",
          icon: ShoppingCart
        },
        {
          title: "Recipe Costing",
          description: "Margin analysis & food cost optimization.",
          href: "/products/recipe-costing",
          icon: Calculator
        }
      ]
    },
    {
      title: "Intelligence",
      items: [
        {
          title: "AI Forecasting",
          description: "Predict demand & prep amounts.",
          href: "/products/ai-forecasting",
          icon: BrainCircuit
        },
        {
          title: "Enterprise Dashboard",
          description: "Multi-location analytics & reporting.",
          href: "/products/enterprise-dashboard",
          icon: BarChart3
        }
      ]
    }
  ],
  solutions: [
    {
      title: "By Business Type",
      items: [
        {
          title: "Enterprise Chains",
          description: "Scalable control for 50+ locations.",
          href: "/solutions/enterprise",
          icon: Building2
        },
        {
          title: "Single Locations",
          description: "All-in-one OS for independent growth.",
          href: "/solutions/single-location",
          icon: Store
        },
        {
          title: "Ghost Kitchens",
          description: "Optimized for delivery-only workflows.",
          href: "/solutions/ghost-kitchen",
          icon: ChefHat
        }
      ]
    }
  ],
  company: [
    {
      title: "Savoré",
      items: [
        {
          title: "About Us",
          description: "Our mission to revolutionize hospitality.",
          href: "/company/about",
          icon: Info
        },
        {
          title: "Contact Us",
          description: "Get in touch with our global team.",
          href: "/company/contact",
          icon: Phone
        }
      ]
    }
  ],
  resources: [
    {
      title: "Learn & Support",
      items: [
        {
          title: "Blog",
          description: "Industry insights and success stories.",
          href: "/resources/blog",
          icon: FileText
        },
        {
          title: "Help Center",
          description: "Guides, tutorials, and documentation.",
          href: "/resources/help",
          icon: HelpCircle
        },
        {
          title: "API Documentation",
          description: "Build custom integrations with our API.",
          href: "/resources/api",
          icon: Code2
        }
      ]
    }
  ],
  pricing: [] // Empty array signifies no mega menu, just a direct link
};
