import { UserPlus } from "lucide-react";

export function EmployeesPageHeader() {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-primary">Xodimlarni boshqarish</h2>
        <p className="mt-1 text-sm text-slate-500">Barcha tumanlar bo’yicha xodim biriktirish va monitoring jarayonlarini boshqaring.</p>
      </div>
      <button className="flex items-center gap-2 rounded-lg bg-[var(--m-primary-container)] px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:bg-primary active:scale-95">
        <UserPlus className="h-4 w-4" />
        Yangi xodim qo’shish
      </button>
    </div>
  );
}
