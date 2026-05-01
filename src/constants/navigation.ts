export type NavigationItem = {
  title: string;
  href: string;
};

export const navigationItems: NavigationItem[] = [
  { title: "Boshqaruv paneli", href: "/dashboard" },
  { title: "Oilalar", href: "/families" },
  { title: "Vazifalar", href: "/tasks" },
  { title: "Monitoring", href: "/monitoring" },
  { title: "Tahlil", href: "/analytics" },
  { title: "Xodimlar", href: "/employees" },
  { title: "Sozlamalar", href: "/settings" },
];
