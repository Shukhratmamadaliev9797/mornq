"use client";

import { Menu } from "lucide-react";

import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function AppShell({
  children,
  contentClassName,
}: {
  children: React.ReactNode;
  contentClassName?: string;
}) {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="min-h-screen lg:pl-[280px]">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="border-b bg-white px-4 py-2 lg:hidden">
            <Sheet>
              <SheetTrigger
                render={<Button variant="outline" size="icon" aria-label="Menyuni ochish" />}
              >
                <Menu className="h-4 w-4" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] p-0">
                <Sidebar />
              </SheetContent>
            </Sheet>
          </div>

          <Topbar />
          <main className={contentClassName ?? "flex-1 p-4 md:p-6"}>
            <div className="mx-auto w-[95%]">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
