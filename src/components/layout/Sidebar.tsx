"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentType } from "react";
import {
  Activity,
  Building2,
  BadgeCheck,
  BarChart3,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Map,
  Settings,
  SquareCheckBig,
  Users,
} from "lucide-react";

import { navigationItems } from "@/constants/navigation";
import { cn } from "@/lib/utils";

const iconByHref: Record<string, ComponentType<{ className?: string }>> = {
  "/dashboard": LayoutDashboard,
  "/families": Users,
  "/tasks": SquareCheckBig,
  "/monitoring": Activity,
  "/map": Map,
  "/analytics": BarChart3,
  "/employees": BadgeCheck,
  "/settings": Settings,
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("mornq_auth");
      document.cookie = "mornq_auth=; Path=/; Max-Age=0; SameSite=Lax";
    }
    router.push("/login");
  };

  return (
    <aside className="flex h-screen w-[280px] flex-col border-r border-border bg-slate-50 p-4 lg:fixed lg:left-0 lg:top-0 lg:z-50">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--m-primary-container)] text-white">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl leading-none font-black text-blue-900">MN Tizimi</h1>
          <p className="mt-1 text-xs text-slate-500">Davlat nazorati</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        <ul className="flex flex-col gap-1">
          {navigationItems.map((item) => {
            const Icon = iconByHref[item.href] ?? LayoutDashboard;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                    isActive
                      ? "bg-white font-semibold text-blue-900 shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-primary",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-1 border-t border-border pt-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-all hover:bg-slate-100">
          <HelpCircle className="h-4 w-4" />
          Yordam markazi
        </button>
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-700 transition-all hover:bg-red-100/60"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Chiqish
        </button>
      </div>
    </aside>
  );
}
