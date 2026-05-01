import { ChevronLeft, ChevronRight } from "lucide-react";

export function FamiliesPagination() {
  return (
    <div className="flex items-center justify-between border-t border-border bg-slate-50/50 px-6 py-4">
      <span className="text-sm text-slate-500">1 dan 5 gacha ko’rsatilmoqda, jami 2,482 ta oila</span>
      <div className="flex items-center gap-1">
        <button className="p-2 text-slate-400 transition-colors disabled:opacity-30" disabled><ChevronLeft className="h-4 w-4" /></button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">1</button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200">2</button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200">3</button>
        <span className="px-2 text-slate-400">...</span>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200">496</button>
        <button className="p-2 text-slate-600 transition-colors hover:text-primary"><ChevronRight className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
