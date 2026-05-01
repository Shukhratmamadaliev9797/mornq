"use client";

import { Bell, LifeBuoy, Search } from "lucide-react";

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-white px-6 shadow-sm">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full rounded-lg border-none bg-slate-50 py-2 pr-4 pl-10 text-sm outline-none ring-0 focus:ring-2 focus:ring-primary/20"
            placeholder="Oila nomi yoki ID bo'yicha qidirish..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 transition-colors hover:bg-slate-50">
          <LifeBuoy className="h-5 w-5 text-slate-500" />
          <span className="text-sm font-medium text-slate-600">Yordam</span>
        </button>
        <div className="relative cursor-pointer">
          <Bell className="h-5 w-5 text-slate-600" />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </div>
        <div className="flex items-center gap-3 border-l border-border pl-6">
          <div className="text-right">
            <p className="text-xs leading-none font-bold text-blue-900">Administrator</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">Bosh foydalanuvchi</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuARcsu83NwTnopVPXVBFhCQW9o6QS6XDpWy86oLyu5Umx4J5DeWww4rCgsyarjBZPQvVD_NBeqDPEXOFMYsPeV-OLMH3YZNvbPUvr90MaUr-5-ONHA5DWQgG8-FDiK0W8Qwm6by37QsyIX2z5vP-dkDi_kpcoDvPNIsO15Xcarcg86rgGRas4A76LWznVixxj94hifFBRTfaFYH8OMWLPdL1tGeXwQcIxad36fMs9lzGCwrLx8MWQFJ3UdF7cVDAoXAA0tW4q0gcFU"
            alt="Administrator Profile"
            className="h-9 w-9 rounded-full bg-slate-200 object-cover"
          />
        </div>
      </div>
    </header>
  );
}
