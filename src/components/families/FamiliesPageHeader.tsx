import { Plus } from "lucide-react";

export function FamiliesPageHeader() {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Oilalarni boshqarish</h2>
        <p className="mt-1 text-sm text-slate-500">Faol oilalar bo’yicha nazorat ma’lumotlarini ko’rib chiqing va boshqaring.</p>
      </div>
      <button className="flex items-center gap-2 rounded-lg bg-[var(--m-primary-container)] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:brightness-110 active:scale-95">
        <Plus className="h-4 w-4" />
        Yangi oila qo’shish
      </button>
    </div>
  );
}
