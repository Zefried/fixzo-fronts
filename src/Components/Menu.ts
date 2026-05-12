import {
  Home,
  Users,
  Settings,
  ShoppingCart,
  FileText,
  UsersRound,
  UserPlus,
  Building,
  Layers,
  Wallet,
  BarChart3,
  Globe,
  Building2,
  Send,
  Network,
  Grid3X3,
  MapPinned,
  Eye

} from "lucide-react";

export type Role = "admin" | "subadmin" | "department";

export type MenuItem = {
  name: string;
  icon: React.ElementType;
  path?: string;
  children?: { name: string; path?: string; icon: React.ElementType;}[];

};

/* ---------- ROLE MENUS ---------- */

export const menus = {
  
  admin: [
    { name: "Dashboard", icon: Home, path:"/dashboard/admin"},

    
    {
      name: "Masters",
      icon: Building,
      children: [
        { name: "Category", icon: Layers, path: "/dashboard/category" },
        { name: "View Category", icon: Layers, path: "/dashboard/view-category" },
        { name: "Add Agent", icon: UserPlus, path: "/dashboard/add-agent" },
        { name: "View Agents", icon: UsersRound, path: "/dashboard/view-agents" }
      ]
    },

    {
      name: "Location Master",
      icon: MapPinned,
      children: [
        { name: "State", icon: Globe, path: "/dashboard/state/create" },
        { name: "Districts", icon: MapPinned, path: "/dashboard/districts/create" },
        { name: "Blocks", icon: Grid3X3, path: "/dashboard/blocks" },
        { name: "Departments", icon: Building2, path: "/dashboard/departments" }
      ]
    },

    {
      name: "Location Grouping",
      icon: Network,
      children: [
        { name: "City", icon: Building2, path: "/dashboard/city" },
        { name: "Sub Locality", icon: MapPinned, path: "/dashboard/sublocality" },
        { name: "Grouping", icon: Layers, path: "/dashboard/grouping" },
        { name: "View Groups", icon: Eye, path: "/dashboard/view-group" }
      ]
    },

    {
      name: "Commission",
      icon: Wallet,
      children: [
        { name: "Release Commission",icon: Send, path: "/dashboard/release-commission" }
      ]
    },

    {
      name: "Reports",
      icon: BarChart3,
      children: [
        { name: "Department Reports", icon:Building2 },
        { name: "Agent Reports", icon: UsersRound},   
      ]
    },

    {
      name: "Controls",
      icon: Settings,
      children: [
        { name: "Agent Limits" },
        { name: "Enable / Disable Accounts" }
        
      ]
    }
  ],

  subadmin: [
    { name: "Home", icon: Home },
    {
      name: "Users",
      icon: Users,
      children: [
        { name: "All Users" }
      ]
    },
    { name: "Orders", icon: ShoppingCart }
  ],

  department: [
    {
    name: "Home",
    icon: Home,
    path: "/dashboard/department",
    },

    {
      name: "Add Agent",
      icon: UserPlus,
      path: "/dashboard/add-agent",
    },

    {
      name: "View Agent Profile",
      icon: UserPlus,
      path: "/dashboard/agent-profile",
    },

    /* Agents */
    {
      name: "All Agents",
      icon: Users,
      path: "/dashboard/total-agents",
    },
    

    /* Workers */
    {
      name: "All Workers",
      icon: UsersRound,
      path: "/dashboard/total-workers",
    },

    /* Transactions */
    {
      name: "All Transactions",
      icon: FileText,
      path: "/dashboard/total-transactions",
    },
  ]
};