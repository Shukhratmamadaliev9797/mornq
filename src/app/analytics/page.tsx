import { AppShell } from "@/components/layout/AppShell";

export default function AnalyticsPage() {
  return (
    <AppShell contentClassName="flex-1 p-8">
      <div className="space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary">Tizim samaradorligi ko&apos;rinishi</h2>
            <p className="mt-1 text-body-sm text-slate-500">Hududiy monitoring va nazorat bo&apos;yicha jamlangan ko&apos;rsatkichlar.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-[var(--m-outline-variant)] bg-white px-4 py-2 text-label-caps font-label-caps text-primary transition-colors hover:bg-[var(--m-surface-container)]">
              <span className="material-symbols-outlined text-sm">calendar_today</span>
              SO&apos;NGGI 30 KUN
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-[var(--m-primary-container)] px-4 py-2 text-label-caps font-label-caps text-white transition-colors hover:bg-primary">
              <span className="material-symbols-outlined text-sm">file_download</span>
              HISOBOTNI YUKLASH
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)]">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-blue-50 p-3 text-primary"><span className="material-symbols-outlined">family_restroom</span></div>
              <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-bold text-green-600">+4.2%</span>
            </div>
            <p className="text-label-caps font-label-caps text-slate-500">JAMI OILALAR</p>
            <h3 className="mt-1 text-3xl font-black text-primary">12,482</h3>
            <p className="mt-4 text-xs text-slate-400">Joriy davrda ro&apos;yxatdan o&apos;tgan</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)]">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-[color:var(--m-secondary-fixed)]/30 p-3 text-secondary"><span className="material-symbols-outlined">verified_user</span></div>
              <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-bold text-green-600">+1.8%</span>
            </div>
            <p className="text-label-caps font-label-caps text-slate-500">YORDAM QAMROVI</p>
            <h3 className="mt-1 text-3xl font-black text-primary">94.2%</h3>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-primary" style={{ width: "94.2%" }} /></div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)]">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-[var(--m-tertiary-fixed)] p-3 text-[var(--m-tertiary)]"><span className="material-symbols-outlined">task_alt</span></div>
              <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-bold text-red-600">-2.1%</span>
            </div>
            <p className="text-label-caps font-label-caps text-slate-500">FAOL VAZIFALAR</p>
            <h3 className="mt-1 text-3xl font-black text-primary">856</h3>
            <p className="mt-4 text-xs text-slate-400">42 ta eskalatsiya kutilmoqda</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)]">
            <div className="mb-4 flex items-start justify-between">
              <div className="rounded-lg bg-slate-100 p-3 text-slate-700"><span className="material-symbols-outlined">query_stats</span></div>
              <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-bold text-green-600">Barqaror</span>
            </div>
            <p className="text-label-caps font-label-caps text-slate-500">JAVOB VAQTI</p>
            <h3 className="mt-1 text-3xl font-black text-primary">4.2 soat</h3>
            <p className="mt-4 text-xs text-slate-400">Hududiy so&apos;rov bo&apos;yicha o&apos;rtacha</p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 rounded-xl border border-slate-200 bg-white p-8 shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)] lg:col-span-8">
            <div className="mb-10 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-primary">Vazifalar samaradorligi trendi</h3>
                <p className="text-sm text-slate-500">So&apos;nggi 6 oyda bajarilgan va kutilayotgan vazifalar</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[var(--m-primary-container)]" /><span className="text-xs font-medium text-slate-600">Bajarilgan</span></div>
                <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-[var(--m-secondary-fixed-dim)]" /><span className="text-xs font-medium text-slate-600">Kutilmoqda</span></div>
              </div>
            </div>
            <div className="relative flex h-64 w-full items-end gap-1">
              {[
                ["Jan", "40%", "20%"],
                ["Fev", "55%", "15%"],
                ["Mar", "65%", "10%"],
                ["Apr", "45%", "25%"],
                ["May", "75%", "12%"],
                ["Iyun", "85%", "8%"],
                ["Iyul", "90%", "5%"],
              ].map(([month, done, pending]) => (
                <div key={month} className="flex h-full flex-1 flex-col justify-end">
                  <div className="flex h-full items-end justify-center gap-1 px-1">
                    <div className="w-3 rounded-t-sm bg-[var(--m-primary-container)]" style={{ height: done }} />
                    <div className="w-3 rounded-t-sm bg-[var(--m-secondary-fixed-dim)]" style={{ height: pending }} />
                  </div>
                  <span className="mt-3 text-center text-[10px] font-medium uppercase text-slate-400">{month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 flex flex-col rounded-xl border border-slate-200 bg-white p-8 shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)] lg:col-span-4">
            <h3 className="mb-1 text-lg font-bold text-primary">Yordam turlari taqsimoti</h3>
            <p className="mb-8 text-sm text-slate-500">Kategoriyalangan yordam so&apos;rovlari.</p>
            <div className="flex-1 space-y-6">
              {[
                ["MOLIYAVIY YORDAM", "42%", "42%", "bg-[var(--m-primary-container)]"],
                ["TIBBIY YORDAM", "28%", "28%", "bg-[var(--m-secondary-container)]"],
                ["TA&apos;LIM XIZMATLARI", "18%", "18%", "bg-[var(--m-outline)]"],
                ["BOSHQA", "12%", "12%", "bg-slate-300"],
              ].map(([name, percent, width, bar]) => (
                <div key={name}>
                  <div className="mb-2 flex justify-between text-xs font-bold text-slate-600"><span>{name}</span><span>{percent}</span></div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${bar}`} style={{ width }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_4px_20px_-2px_rgba(0,74,153,0.05)]">
          <div className="flex items-center justify-between border-b border-slate-200 px-8 py-6">
            <div>
              <h3 className="text-lg font-bold text-primary">Hududlar kesimida taqqoslash</h3>
              <p className="text-sm text-slate-500">Viloyatlar bo&apos;yicha monitoring ko&apos;rsatkichlari.</p>
            </div>
            <button className="text-sm font-semibold text-[var(--m-primary-container)] hover:underline">Batafsil xarita</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-8 py-4 text-[11px] font-bold tracking-wider text-slate-500 uppercase">Hudud</th>
                  <th className="px-8 py-4 text-[11px] font-bold tracking-wider text-slate-500 uppercase">Oilalar</th>
                  <th className="px-8 py-4 text-[11px] font-bold tracking-wider text-slate-500 uppercase">Yordam qamrovi</th>
                  <th className="px-8 py-4 text-[11px] font-bold tracking-wider text-slate-500 uppercase">O&apos;rtacha javob vaqti</th>
                  <th className="px-8 py-4 text-[11px] font-bold tracking-wider text-slate-500 uppercase">Holat</th>
                  <th className="px-8 py-4 text-right text-[11px] font-bold tracking-wider text-slate-500 uppercase">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["T", "Toshkent shahar", "4,205", "98%", "3.5 soat", "Optimal", "bg-green-50 text-green-700", "bg-green-500"],
                  ["S", "Samarqand viloyati", "3,110", "92%", "4.1 soat", "Optimal", "bg-green-50 text-green-700", "bg-green-500"],
                  ["F", "Farg&apos;ona viloyati", "2,850", "85%", "5.8 soat", "Kechikkan", "bg-amber-50 text-amber-700", "bg-amber-500"],
                  ["B", "Buxoro viloyati", "1,940", "95%", "3.8 soat", "Optimal", "bg-green-50 text-green-700", "bg-green-500"],
                ].map(([initial, region, families, coverage, response, status, statusClass, barClass]) => (
                  <tr key={region} className="transition-colors hover:bg-slate-50">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-primary">{initial}</div>
                        <span className="text-sm font-semibold text-primary">{region}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm font-medium text-slate-600">{families}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100"><div className={`h-full ${barClass}`} style={{ width: coverage }} /></div>
                        <span className="text-xs font-bold text-slate-700">{coverage}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-slate-600">{response}</td>
                    <td className="px-8 py-5"><span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${statusClass}`}>{status}</span></td>
                    <td className="px-8 py-5 text-right">
                      <button className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-200 hover:text-primary">
                        <span className="material-symbols-outlined">trending_flat</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
