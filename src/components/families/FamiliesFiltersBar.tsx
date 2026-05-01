import { Download, Filter } from "lucide-react";

export function FamiliesFiltersBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-slate-50/50 p-4">
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-1">
          <span className="pl-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">Hudud</span>
          <select className="min-w-[180px] rounded-lg border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:ring-primary/20">
            <option>Barcha hududlar</option>
            <option>Toshkent shahri</option>
            <option>Samarqand viloyati</option>
            <option>Farg’ona vodiysi</option>
            <option>Buxoro viloyati</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="pl-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">Holat</span>
          <select className="min-w-[150px] rounded-lg border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:ring-primary/20">
            <option>Barcha holatlar</option>
            <option>Yordam biriktirilgan</option>
            <option>Kutilmoqda</option>
            <option>Ko’rib chiqilmoqda</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="rounded-lg border border-transparent p-2 text-slate-500 transition-all hover:border-border hover:bg-white hover:text-primary">
          <Filter className="h-4 w-4" />
        </button>
        <button className="rounded-lg border border-transparent p-2 text-slate-500 transition-all hover:border-border hover:bg-white hover:text-primary">
          <Download className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
