import { AppShell } from "@/components/layout/AppShell";

const employeeRows = [
  {
    name: "Jasur Kurbanov",
    email: "jasur.k@mn.gov.uz",
    role: "Inspektor",
    assigned: "12",
    district: "Yunusobod",
    status: "Faol",
    statusClass: "bg-emerald-100 text-emerald-800",
    dotClass: "bg-emerald-500",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsVWBs2pcXFHQJbpeIAiBdBB4wh5h9MCD6C9epwsQkpTgwsNLRHCae4xqRQ8EIOr5dRkgZx6IA1Y5_nDLyZocPyH0xSSrnIhimoDPVQ74UCwQmE3iId80tMO-HZwqLoaBk6hXIofBjZ1Wtro_FntmVvYmWbjzOBWxCH_YRCKzr_4aWBul1m9f33wULFyAythJJXDnZtAvYlvOumdQkDL1-60TsmsYRi8NZsnZAEa1Z5zcEJvA8SNcCOQ73E7zqpsCE73ypvBXdjXM",
  },
  {
    name: "Dilnoza Alimova",
    email: "d.alimova@mn.gov.uz",
    role: "Nazoratchi",
    assigned: "28",
    district: "Chilonzor",
    status: "Faol",
    statusClass: "bg-emerald-100 text-emerald-800",
    dotClass: "bg-emerald-500",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7J-xElzj8l_PP6o-WaT3e1CkFJBSpMk3gcu7gjc789TtrSJ4Nbyczp2wXZ29h_MAAQK7XKjYIpQo0_2FzOIJDOjv8Nn-GhaCXE09Y9wMOHoqPFDYoqAmKx6w5TRT0vk7yiPvbIDAWdt7Z6ZyPgIGMR0NYJioxT20rY73qJDIpiRJlJ_F3_1lEomDkEcMOwo0mi_Lg9FpHDNb-bQGxeP0nOkJYORXoBvPVYCLCtNEuhMzeOg2inBgw8xoaGx37uxyJ7RjT3DRkCKo",
  },
  {
    name: "Azizbek Rasulov",
    email: "a.rasulov@mn.gov.uz",
    role: "Inspektor",
    assigned: "5",
    district: "Mirzo Ulug’bek",
    status: "Ta’tilda",
    statusClass: "bg-amber-100 text-amber-800",
    dotClass: "bg-amber-500",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEBO_tm3s7fWMO7g4UfFCqmS4AwcS81z047HmmT7Be5Bk3nxceECVLBjA1gw-doCRDmiwazEGNPluGPXc8VW6hzuwRK6Fg3q7jEH4Ien_ZQLY5MOhi-VDj-H04S2b7eGD_d_7Qux4-NeP8YnmrK4NbNyv3rZKqjYo-ovWP7qvKnNkQXABrghudb2-HDx9lIh_Qx5Mex2qXTH_KJCMzACXetxfFPd8jKvwZJ_fv1DyzdkDr0l136n14zB-a_kHLJa3lvUGETTd70Ac",
  },
  {
    name: "Malika Karimova",
    email: "m.karimova@mn.gov.uz",
    role: "Nazoratchi",
    assigned: "19",
    district: "Yakkasaroy",
    status: "Faol",
    statusClass: "bg-emerald-100 text-emerald-800",
    dotClass: "bg-emerald-500",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACMaLvyeZMejT3PubRkoRQ_NqU8qwpKLpAuhu-q1vHZYOVO6Mmm7vbtC_qH1Qm4BdS3-0beDpY1rFEtLDjqK-F2JjC8Z7zH64ntscP-cUFyKx1k24gOIhZ4rMauVfveWt9dmQlPJ7T6oE5azBYO3QsqV25M7sxSSrCu4GFr4WnOsWUWmCIzNOnPKKARJrT25Ap4PIZJG4pKyExQcE3nMP5KACiN5hFnKW-lcS5yxpsPS-nr97hCVu6aq2bBhwCD3spTfN4MFjN1dM",
  },
];

export default function Page() {
  return (
    <AppShell contentClassName="flex-1 p-8">
      <div className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-headline-md text-2xl font-semibold text-primary">Xodimlarni boshqarish</h2>
            <p className="mt-1 text-sm text-slate-500">
              Barcha tumanlar bo’yicha xodim biriktirish va monitoring jarayonlarini boshqaring.
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-[var(--m-primary-container)] px-4 py-2 font-medium text-white shadow-md transition-all hover:bg-primary active:scale-95">
            <span className="material-symbols-outlined text-lg">person_add</span>
            Yangi xodim qo’shish
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">JAMI XODIMLAR</p>
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold text-primary">1,284</h3>
              <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-600">+12%</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">FAOL INSPEKTORLAR</p>
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold text-primary">856</h3>
              <span className="material-symbols-outlined text-[var(--m-primary-container)]">how_to_reg</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">OCHIQ VAZIFALAR</p>
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold text-primary">42</h3>
              <span className="rounded bg-amber-50 px-2 py-1 text-xs font-bold text-amber-600">Yuqori ustuvor</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <p className="mb-2 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">QAMRAB OLINGAN TUMANLAR</p>
            <div className="flex items-center justify-between">
              <h3 className="text-3xl font-bold text-primary">18/24</h3>
              <div className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 bg-primary" />
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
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
                <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-slate-400">
                  expand_more
                </span>
              </div>
              <div className="relative">
                <select className="cursor-pointer appearance-none rounded-lg border border-border bg-white py-1.5 pr-10 pl-3 text-sm font-medium focus:border-[var(--m-primary-container)] focus:ring-[var(--m-primary-container)]">
                  <option>Holat: Barchasi</option>
                  <option>Faol</option>
                  <option>Ta’tilda</option>
                  <option>Faol emas</option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-slate-400">
                  expand_more
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-border p-2 text-slate-500 transition-colors hover:bg-slate-100">
                <span className="material-symbols-outlined">filter_list</span>
              </button>
              <button className="rounded-lg border border-border p-2 text-slate-500 transition-colors hover:bg-slate-100">
                <span className="material-symbols-outlined">download</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-slate-50">
                  <th className="px-6 py-4 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">Xodim nomi</th>
                  <th className="px-6 py-4 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">Lavozim</th>
                  <th className="px-6 py-4 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">Biriktirilgan oilalar</th>
                  <th className="px-6 py-4 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">Tuman</th>
                  <th className="px-6 py-4 text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">Holat</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold tracking-[0.05em] text-slate-500 uppercase">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {employeeRows.map((row) => (
                  <tr key={row.email} className="group transition-colors hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img alt="Xodim rasmi" className="h-10 w-10 rounded-lg object-cover" src={row.avatar} />
                        <div>
                          <p className="font-semibold text-blue-900">{row.name}</p>
                          <p className="text-xs text-slate-500">{row.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-700">{row.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">{row.assigned}</span>
                        <div className="flex -space-x-2">
                          <div className="h-6 w-6 rounded-full border-2 border-white bg-slate-200" />
                          <div className="h-6 w-6 rounded-full border-2 border-white bg-slate-300" />
                          <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-400 text-[8px] font-bold text-white">
                            +{Number(row.assigned) - 2}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{row.district}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${row.statusClass}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${row.dotClass}`} />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded bg-primary px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-sm transition-all hover:bg-blue-800 group-hover:opacity-100">
                        Oilaga biriktirish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-border bg-white p-4">
            <p className="text-sm text-slate-500">
              <span className="font-bold text-slate-900">1-4</span> oralig’i, jami{" "}
              <span className="font-bold text-slate-900">1,284</span> xodim
            </p>
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-400 transition-colors disabled:opacity-50" disabled>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="h-8 w-8 rounded bg-primary text-sm font-bold text-white">1</button>
              <button className="h-8 w-8 rounded text-sm font-medium hover:bg-slate-100">2</button>
              <button className="h-8 w-8 rounded text-sm font-medium hover:bg-slate-100">3</button>
              <span className="px-2 text-slate-400">...</span>
              <button className="h-8 w-8 rounded text-sm font-medium hover:bg-slate-100">42</button>
              <button className="p-2 text-slate-400 transition-colors hover:text-primary">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-xl bg-[var(--m-primary-container)] p-6 text-white lg:col-span-2">
            <div className="relative z-10">
              <h4 className="mb-2 text-xl font-bold">Choraklik xodimlar samaradorligi hisoboti</h4>
              <p className="max-w-md text-sm leading-relaxed text-blue-100">
                Ushbu oy dala hisobotlarining 92% o’z vaqtida yakunlandi. Yangi biriktirish mantiqi joriy etilgach,
                samaradorlik 15% ga oshdi.
              </p>
              <button className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[var(--m-primary-container)] transition-colors hover:bg-blue-50">
                Batafsil hisobot
              </button>
            </div>
            <div className="pointer-events-none absolute top-0 right-0 bottom-0 flex items-center opacity-10">
              <span className="material-symbols-outlined text-[160px]">trending_up</span>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <h4 className="mb-4 flex items-center gap-2 font-bold text-primary">
              <span className="material-symbols-outlined text-amber-500">warning</span>
              Ogohlantirishlar va bildirishnomalar
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 border-b border-slate-100 pb-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <span className="material-symbols-outlined text-sm text-slate-500">event_busy</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Xodimlar yetishmovchiligi</p>
                  <p className="text-xs text-slate-500">
                    Chilonzor tumanida yuqori yuklama uchun yana 3 nafar inspektor kerak.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <span className="material-symbols-outlined text-sm text-slate-500">pending_actions</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Vazifalar navbati</p>
                  <p className="text-xs text-slate-500">
                    12 ta qayta biriktirish so’rovi hududiy menejer tasdig’ini kutmoqda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
