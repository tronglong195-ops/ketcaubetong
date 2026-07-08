import {
  BookOpen,
  Boxes,
  Calculator,
  Construction,
  FileText,
  Home,
  LibraryBig,
  Search,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  progress: number;
  group: "core" | "elements" | "tools";
}

export const navigationItems: NavigationItem[] = [
  { id: "home", label: "Tổng quan BTCT", href: "/", icon: Home, progress: 72, group: "core" },
  {
    id: "calculation-base",
    label: "Cơ sở tính toán",
    href: "/lesson/beam-flexure-intro",
    icon: BookOpen,
    progress: 38,
    group: "core",
  },
  { id: "materials", label: "Vật liệu bê tông", href: "/lesson/beam-flexure-intro", icon: FileText, progress: 25, group: "core" },
  { id: "steel", label: "Vật liệu cốt thép", href: "/lesson/beam-flexure-intro", icon: FileText, progress: 28, group: "core" },
  { id: "limit-states", label: "Trạng thái giới hạn", href: "/lesson/beam-flexure-intro", icon: FileText, progress: 18, group: "core" },
  { id: "flexure", label: "Cấu kiện chịu uốn", href: "/lesson/beam-flexure-intro", icon: Workflow, progress: 64, group: "elements" },
  { id: "beam", label: "Dầm BTCT", href: "/lab", icon: Boxes, progress: 76, group: "elements" },
  { id: "slab", label: "Sàn BTCT", href: "/lab?model=slab", icon: Boxes, progress: 22, group: "elements" },
  { id: "column", label: "Cột BTCT", href: "/lab?model=column", icon: Boxes, progress: 18, group: "elements" },
  { id: "footing", label: "Móng BTCT", href: "/lab?model=footing", icon: Construction, progress: 12, group: "elements" },
  { id: "models", label: "Thư viện mô hình 3D", href: "/lab", icon: LibraryBig, progress: 46, group: "tools" },
  { id: "calculator", label: "Công cụ tính nhanh", href: "/calculator", icon: Calculator, progress: 58, group: "tools" },
  { id: "search", label: "Tra cứu thuật ngữ", href: "/lesson/beam-flexure-intro", icon: Search, progress: 14, group: "tools" },
];

export const navigationGroups = [
  { id: "core", label: "Nền tảng" },
  { id: "elements", label: "Cấu kiện" },
  { id: "tools", label: "Công cụ" },
] as const;
