import { Download, Filter } from "lucide-react";

export function EmployeesFiltersBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-[var(--m-surface-container-low)] p-4">
      <div className="flex items-center gap-3">
        <div className="relative">
          <select className="cursor-pointer appearance-none rounded-lg border border-border bg-white py-1.5 pr-10 pl-3 text-sm font-medium focus:border-[var(--m-primary-container)] focus:ring-[var(--m-primary-container)]">
            <option>Barcha lavozimlar</option>
            <option>Inspektor</option>
            <option>Nazoratchi</option>
            <option>Dala xodimi</option>
            <option>Hududiy menejer</option>
          </select>
        </div>
        <div className="relative">
          <select className="cursor-pointer appearance-none rounded-lg border border-border bg-white py-1.5 pr-10 pl-3 text-sm font-medium focus:border-[var(--m-primary-container)] focus:ring-[var(--m-primary-container)]">
            <option>Holat: Barchasi</option>
            <option>Faol</option>
            <option>Ta’tilda</option>
            <option>Faol emas</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="rounded-lg border border-border p-2 text-slate-500 transition-colors hover:bg-slate-100">
          <Filter className="h-4 w-4" />
        </button>
        <button className="rounded-lg border border-border p-2 text-slate-500 transition-colors hover:bg-slate-100">
          <Download className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
