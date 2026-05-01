import { AppShell } from "@/components/layout/AppShell";

export default function TasksPage() {
  type MonitoringTaskRow = {
    title: string;
    code: string;
    type: string;
    typeClass: string;
    assignee: string;
    avatar: string;
    deadline: string;
    status: string;
    statusClass: string;
    dotClass: string;
    bulletClass: string;
    rowClass: string;
    deadlineClass?: string;
  };

  const rows: MonitoringTaskRow[] = [
    {
      title: "Oylik oila baholashi",
      code: "#TSK-8821",
      type: "Davriy",
      typeClass: "bg-blue-100 text-blue-800",
      assignee: "Alisher Usmanov",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCibje5vlugyAxrVWLSiTfDHypsF4Vwr_l6OfX7smPsKYR8SNPDuHplrNABHDQ3hpNVbbA-LuITWBN0Mi-YQMqMjaQpWvNTvg3cml1FNVjkSupgTfTOSo2rI2xPIa4CDIfhGTumlTL62WxHpmMp9_-3qWFxpFoXOFqdBhQc-Yj1gYQXmNsIOTrtiuB4k980T-i1aW9zhQo6aNxFi1yfhpWNdZv7G-4ZenNi67Q4mGaEmXMzcKMHpQhvHyjgYiQnDfuK1IaEmDVFGS0",
      deadline: "20 Okt, 2023",
      status: "Bajarilgan",
      statusClass: "bg-green-100 text-green-700",
      dotClass: "bg-green-500",
      bulletClass: "bg-blue-500",
      rowClass: "",
    },
    {
      title: "Shoshilinch tekshiruv: 4-zona",
      code: "#TSK-9904",
      type: "Bir martalik",
      typeClass: "bg-slate-100 text-slate-800",
      assignee: "Zulayho G’ulomova",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAiVTfAgmAeBPhISWe9XfQoDvS7NPorqeOXJV6SI176S7BTaEahUAFR0sqzwTi-y-0zK4lk0GsQV2OjvtKRbXpGcJ9L5tPlygncBeD-VZPTI4YjW2d0zbro15s1UfGlN3fu3oU85iW4g5lXw7pTTG-LvDw0jZDb18Fp0or8USOfVo2ZsKsF21s0zieX_sucDA_VA87df5hkYWWCfpjgMUXYPMhEyELNOUO6zMI5uQs366MEC79xiDP_iNBk5tV3KBoZW5rC-Mv1K1w",
      deadline: "14 Okt, 2023",
      status: "Muddati o’tgan",
      statusClass: "bg-rose-100 text-rose-700",
      dotClass: "bg-rose-500",
      bulletClass: "bg-rose-500",
      rowClass: "bg-rose-50/20",
      deadlineClass: "font-bold text-rose-600",
    },
    {
      title: "Muvofiqlik auditi: B tumani",
      code: "#TSK-9012",
      type: "Bir martalik",
      typeClass: "bg-slate-100 text-slate-800",
      assignee: "Jasur Rahimov",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAc4YdnXmUXZLOvFcOlslwqjrGRBDTSqJaDYByIxrWRyxOOnYeHWfVUWMNTmNBk8roJeopy3ur1OGpBv3Av5uDdVgO18ezx3MAgTmnO3W09mxzKiWPFHPPbkCrW91AapcflzRMK2VqV2IdMkboEt08ZYZeXUyJ0TuS_LNg5Hx4dcsQCrJJFMhqKqWeZ8JNQZ3LCvDNq5YIHDTE3DP3_PI_xtx5IrgVC2mPKTcSbIc92VFxAAsPDz_MOb17eFZ2fnSEM-NRf75FvLO8",
      deadline: "22 Okt, 2023",
      status: "Jarayonda",
      statusClass: "bg-amber-100 text-amber-700",
      dotClass: "bg-amber-500",
      bulletClass: "bg-amber-500",
      rowClass: "",
    },
    {
      title: "Ikki haftalik tizim holati tekshiruvi",
      code: "#TSK-7712",
      type: "Davriy",
      typeClass: "bg-blue-100 text-blue-800",
      assignee: "Sanjar To’rayev",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA-4-knxxg7MF6KZjZYRaRe-lLJg2TW8olQ8Rd3ngqoUPrm3KKwxspTkC8eCvQ7oVURlS1mrdOfIgzjZ2_c5DNaLeDdJH4xK-YnJ2w_eTgb6W_TmUf1ZTOiFzp8DzFq2ONahSPBam8v5Etz1KyK11Yx7fPFOmgQn01UTLiLAwowlFb6Aq4NNmZuy8Utplpbr-KaNTxxU5ds3DiqJZC7m0KrEAXHddy0cqnc6pcTmva997cjGMPL6Or9u_Pk73UjSRpQFQS6RHTsCzw",
      deadline: "19 Okt, 2023",
      status: "Bajarilgan",
      statusClass: "bg-green-100 text-green-700",
      dotClass: "bg-green-500",
      bulletClass: "bg-blue-500",
      rowClass: "",
    },
    {
      title: "Choraklik resurs taqsimoti so’rovi",
      code: "#TSK-6651",
      type: "Davriy",
      typeClass: "bg-blue-100 text-blue-800",
      assignee: "Nigora Shokirova",
      avatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCqCKxQibYZTO-x2H6bHDQKil_h59SeN8gV-cZZBx65q8f-7axano3wRFLlY2EJeQNkXHe08RiOI_J7YRix8d144G5LHKH6g8V3Jw7oAUVkh1da824nubQC_UKl-opH5tGZn_vwOBYNEgEg4QJ8Reuupy-kmfee536uDyYyRBtLvh2Fghvkwm_8xKnJlTX-9LDTZMYMo5KA_g-beApkrBdHSehrIFGBl_SlMYRSTjFtaAQifjCSZApw9lFLcKR9ba6ZUc5RyOkXpWA",
      deadline: "12 Okt, 2023",
      status: "Muddati o’tgan",
      statusClass: "bg-rose-100 text-rose-700",
      dotClass: "bg-rose-500",
      bulletClass: "bg-blue-500",
      rowClass: "bg-rose-50/20",
      deadlineClass: "font-bold text-rose-600",
    },
  ];

  return (
    <AppShell contentClassName="flex-1 p-8">
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-display-lg font-display-lg text-primary">Vazifalarni boshqarish</h2>
            <p className="mt-1 text-body-sm text-slate-500">Faol ma’muriy vazifalar uchun nazorat va monitoring.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
              <button className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-sm font-semibold text-primary transition-all">
                <span className="material-symbols-outlined text-lg">list</span>
                Ro’yxat
              </button>
              <button className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-slate-500 transition-all hover:bg-slate-50">
                <span className="material-symbols-outlined text-lg">calendar_month</span>
                Taqvim
              </button>
            </div>
            <button className="flex items-center gap-2 rounded-lg bg-[var(--m-primary-container)] px-5 py-2.5 font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-95">
              <span className="material-symbols-outlined">add</span>
              Vazifa yaratish
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="flex items-center gap-4 rounded-xl border border-[var(--m-outline-variant)] bg-white p-5 shadow-sm">
            <div className="rounded-lg bg-blue-50 p-3 text-primary"><span className="material-symbols-outlined">task</span></div>
            <div><p className="text-label-caps text-slate-500">Jami faol</p><h4 className="text-headline-md font-headline-md text-primary">128</h4></div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-[var(--m-outline-variant)] bg-white p-5 shadow-sm">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600"><span className="material-symbols-outlined">check_circle</span></div>
            <div><p className="text-label-caps text-slate-500">Bugun bajarilgan</p><h4 className="text-headline-md font-headline-md text-primary">42</h4></div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-[var(--m-outline-variant)] bg-white p-5 shadow-sm">
            <div className="rounded-lg bg-amber-50 p-3 text-amber-600"><span className="material-symbols-outlined">pending</span></div>
            <div><p className="text-label-caps text-slate-500">Ko’rib chiqish kutilmoqda</p><h4 className="text-headline-md font-headline-md text-primary">15</h4></div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-[var(--m-outline-variant)] bg-white p-5 shadow-sm">
            <div className="rounded-lg bg-rose-50 p-3 text-rose-600"><span className="material-symbols-outlined">error</span></div>
            <div><p className="text-label-caps text-slate-500">Muddati o’tgan vazifalar</p><h4 className="text-headline-md font-headline-md text-rose-700">7</h4></div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[var(--m-outline-variant)] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--m-outline-variant)] bg-slate-50/50 p-4">
            <h3 className="px-2 font-bold text-primary">Vazifalar ro’yxati</h3>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 transition-colors hover:text-primary"><span className="material-symbols-outlined">filter_list</span></button>
              <button className="p-2 text-slate-400 transition-colors hover:text-primary"><span className="material-symbols-outlined">more_vert</span></button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-6 py-4 text-label-caps font-semibold tracking-wider text-slate-500">ID va vazifa nomi</th>
                  <th className="px-6 py-4 text-center text-label-caps font-semibold tracking-wider text-slate-500">Turi</th>
                  <th className="px-6 py-4 text-label-caps font-semibold tracking-wider text-slate-500">Biriktirilgan xodim</th>
                  <th className="px-6 py-4 text-label-caps font-semibold tracking-wider text-slate-500">Muddat</th>
                  <th className="px-6 py-4 text-label-caps font-semibold tracking-wider text-slate-500">Holat</th>
                  <th className="px-6 py-4 text-right text-label-caps font-semibold tracking-wider text-slate-500">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.code} className={`group transition-colors hover:bg-slate-50 ${row.rowClass}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${row.bulletClass}`} />
                        <div>
                          <p className="text-body-sm font-bold text-slate-800">{row.title}</p>
                          <p className="font-data-mono text-xs text-slate-400">{row.code}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${row.typeClass}`}>{row.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={row.avatar} alt={row.assignee} className="h-6 w-6 rounded-full border border-slate-200" />
                        <span className="text-body-sm text-slate-700">{row.assignee}</span>
                      </div>
                    </td>
                    <td className={`px-6 py-4 font-data-mono text-slate-600 ${row.deadlineClass ?? ""}`}>{row.deadline}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${row.statusClass}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${row.dotClass}`} />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1 text-slate-400 hover:text-primary">
                        <span className="material-symbols-outlined text-lg">open_in_new</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--m-outline-variant)] bg-slate-50 p-4">
            <p className="font-public-sans text-xs text-slate-500">128 ta vazifadan 5 tasi ko’rsatilmoqda</p>
            <div className="flex gap-1">
              <button className="rounded border border-slate-200 bg-white p-2 text-slate-400 transition-all hover:bg-slate-50 active:scale-95">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button className="rounded border border-[var(--m-primary-container)] bg-[var(--m-primary-container)] px-3 py-1 text-xs font-bold text-white">1</button>
              <button className="rounded border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 hover:bg-slate-50">2</button>
              <button className="rounded border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 hover:bg-slate-50">3</button>
              <button className="rounded border border-slate-200 bg-white p-2 text-slate-400 transition-all hover:bg-slate-50 active:scale-95">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl border border-white bg-white/60 p-6 shadow-xl backdrop-blur-md lg:col-span-2">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-[160px]">event_note</span>
            </div>
            <div className="relative z-10">
              <h4 className="mb-4 text-headline-md font-bold text-primary">Vazifalar jadvali</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                  <div className="min-w-[50px] rounded-lg bg-blue-100 p-2 text-center font-bold text-blue-800"><p className="text-xs uppercase">Okt</p><p className="text-lg">24</p></div>
                  <div><h5 className="font-bold text-slate-800">Hududiy monitoring ko’rigi</h5><p className="text-xs text-slate-500">Q4 maqsadlari bo’yicha barcha tumanlar hisobot sessiyasi.</p></div>
                </div>
                <div className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                  <div className="min-w-[50px] rounded-lg bg-amber-100 p-2 text-center font-bold text-amber-800"><p className="text-xs uppercase">Okt</p><p className="text-lg">26</p></div>
                  <div><h5 className="font-bold text-slate-800">Yillik xavfsizlik auditi muddati</h5><p className="text-xs text-slate-500">2-zona infratuzilmasi uchun majburiy tekshiruv.</p></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-primary p-6 text-white shadow-xl">
            <div>
              <span className="material-symbols-outlined mb-4 text-4xl" style={{ fontVariationSettings: "’FILL’ 1" }}>tips_and_updates</span>
              <h4 className="mb-2 text-headline-md font-bold">Samaradorlik tahlili</h4>
              <p className="text-sm leading-relaxed opacity-80">Tizim ma’lumotlariga ko’ra <span className="font-bold underline">Alisher Usmanov</span> ga biriktirilgan vazifalar hududiy o’rtachaga nisbatan 15% tezroq bajariladi. Uni ustuvor nazorat rollariga tavsiya etish mumkin.</p>
            </div>
            <button className="mt-6 w-full rounded-xl border border-white/20 bg-white/10 py-3 font-bold transition-all hover:bg-white/20">Barcha tahlillar</button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
