export function EmployeesPagination() {
  return (
    <div className="flex items-center justify-between border-t border-border bg-white p-4">
      <p className="text-sm text-slate-500"><span className="font-bold text-slate-900">1-4</span> oralig’i, jami <span className="font-bold text-slate-900">1,284</span> xodim</p>
      <div className="flex items-center gap-1">
        <button className="p-2 text-slate-400 disabled:opacity-50" disabled>‹</button>
        <button className="h-8 w-8 rounded bg-primary text-sm font-bold text-white">1</button>
        <button className="h-8 w-8 rounded text-sm font-medium hover:bg-slate-100">2</button>
        <button className="h-8 w-8 rounded text-sm font-medium hover:bg-slate-100">3</button>
        <span className="px-2 text-slate-400">...</span>
        <button className="h-8 w-8 rounded text-sm font-medium hover:bg-slate-100">42</button>
        <button className="p-2 text-slate-400">›</button>
      </div>
    </div>
  );
}

export function EmployeesInsights() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="relative overflow-hidden rounded-xl bg-[var(--m-primary-container)] p-6 text-white lg:col-span-2">
        <div className="relative z-10">
          <h4 className="mb-2 text-xl font-bold">Choraklik xodimlar samaradorligi hisoboti</h4>
          <p className="max-w-md text-sm leading-relaxed text-blue-100">Ushbu oy dala hisobotlarining 92% o’z vaqtida yakunlandi. Yangi biriktirish mantiqi joriy etilgach, samaradorlik 15% ga oshdi.</p>
          <button className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[var(--m-primary-container)] hover:bg-blue-50">Batafsil hisobot</button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <h4 className="mb-4 flex items-center gap-2 font-bold text-primary">Ogohlantirishlar va bildirishnomalar</h4>
        <div className="space-y-4">
          <div className="flex gap-3 border-b border-border pb-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">Xodimlar yetishmovchiligi</p>
              <p className="text-xs text-slate-500">Chilonzor tumanida yuqori yuklama uchun yana 3 nafar inspektor kerak.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">Vazifalar navbati</p>
              <p className="text-xs text-slate-500">12 ta qayta biriktirish so’rovi hududiy menejer tasdig’ini kutmoqda.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
