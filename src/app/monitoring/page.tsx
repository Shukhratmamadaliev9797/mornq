import { AppShell } from "@/components/layout/AppShell";

export default function MonitoringPage() {
  return (
    <AppShell contentClassName="flex-1 p-8">
      <div className="space-y-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="mb-1 text-headline-md font-headline-md text-primary">Tashrif monitoring oqimi</h2>
            <p className="text-body-sm text-slate-500">Field ma&apos;lumotlar va supervayzer tekshiruvlarining jonli oqimi</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-[var(--m-outline-variant)] bg-white px-4 py-2 text-label-caps font-label-caps uppercase text-primary transition-colors hover:bg-[var(--m-surface-container)]">
              <span className="material-symbols-outlined text-sm">filter_list</span>
              Oqimni filtrlash
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-label-caps font-label-caps text-white uppercase shadow-md transition-all hover:bg-[var(--m-primary-container)]">
              <span className="material-symbols-outlined text-sm">download</span>
              Hisobotni yuklash
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8 space-y-6">
            <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
              <div className="flex">
                <div className="relative h-64 w-1/3 overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFOF1hLO9_E04BDrScbzhumNANpgiTWDPSTQa0-ARGnPSEmNwby6S1Y9SaLD4vbQGkkEWV7tCYyqBr5nbbgyiemEip1mr7SWqimgFk_avmLnNYBk7QuL-iPWiqSpUjidgAt1sF8Az4kjBzVbpgBw3XcWuiiEXXk4YKpvgZRdPV7D64nsaWRa6DI87WgD4R1MywYhjjhVRmbGe0bQLPaayEEo2wt_0s6G4L9VI6IJhQ37Cb8yNXB9H4UnS9TZe33JWQ-e_kqXbxpuw"
                    alt="Tashrif joyi rasmi"
                  />
                  <div className="absolute top-3 left-3 rounded bg-black/50 px-2 py-1 text-[10px] font-mono tracking-widest text-white uppercase backdrop-blur-md">
                    IMG_9402_VERIFIED
                  </div>
                </div>
                <div className="flex w-2/3 flex-col p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-label-caps font-label-caps text-primary uppercase">Muborak tumani, 44-uchastka</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                        <span className="font-data-mono text-xs text-slate-500">ID: 8829-X</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Oila tashrifi: Abdullayevlar xonadoni</h3>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-[var(--m-error-container)] px-2 py-1 text-[10px] font-bold text-[var(--m-error)]">
                      <span className="material-symbols-outlined text-sm">warning</span>
                      JOYLASHUV XATOSI
                    </div>
                  </div>

                  <div className="mb-6 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--m-surface-container)] text-primary">
                        <span className="material-symbols-outlined">person</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-label-caps text-slate-500 uppercase">Field agent</p>
                        <p className="text-sm font-bold">Jasur Kamolov</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--m-surface-container)] text-primary">
                        <span className="material-symbols-outlined">schedule</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-label-caps text-slate-500 uppercase">Yuborilgan vaqt</p>
                        <p className="text-sm font-bold">Bugun, 14:22</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex -space-x-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-[10px] font-bold text-blue-800">JK</div>
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-slate-200 text-[10px] font-bold text-slate-600">
                        <span className="material-symbols-outlined text-xs">more_horiz</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="rounded-lg px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50">Keyinga qoldirish</button>
                      <button className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[var(--m-primary-container)]">Tashrifni tasdiqlash</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
              <div className="flex">
                <div className="relative h-64 w-1/3 overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2zWLa1-LmjzBcm4NaoSASOlTuCyKdl8Tc0pzRR_sYoqBX_aJd6t0KJkuQCbaIRYoh-yxjErpsTiv5h5_drp2OdBskooV02Ogf0jVu4bPRhkRYaIl6O2eoYk7gbQ7AlBNFJUh3PeN3ou27YDyh1ff1oFSzpfE88-XX_IqcHdwH5voQRQSrYA5cOHyWzXhcYzxwkJO4qftbPLOFCSJ6CkTP7beva3pf-LWctSx-fgQCpAMEyEDIoEMvtuBqe458fFcsKW43nHif1sc"
                    alt="Hujjat rasmi"
                  />
                  <div className="absolute top-3 left-3 rounded bg-black/50 px-2 py-1 text-[10px] font-mono tracking-widest text-white uppercase backdrop-blur-md">
                    DOC_7710_VERIFIED
                  </div>
                </div>
                <div className="flex w-2/3 flex-col p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-label-caps font-label-caps text-primary uppercase">Toshkent, Yunusobod</span>
                        <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                        <span className="font-data-mono text-xs text-slate-500">ID: 1092-A</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Vazifa: Ijtimoiy yordam baholashi</h3>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-[var(--m-secondary-container)] px-2 py-1 text-[10px] font-bold text-[var(--m-on-secondary-container)]">
                      <span className="material-symbols-outlined text-sm">content_copy</span>
                      DUBLIKAT MEDIA
                    </div>
                  </div>

                  <div className="mb-6 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--m-surface-container)] text-primary">
                        <span className="material-symbols-outlined">person</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-label-caps text-slate-500 uppercase">Field agent</p>
                        <p className="text-sm font-bold">Otabek Shodiyev</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--m-surface-container)] text-primary">
                        <span className="material-symbols-outlined">schedule</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-label-caps text-slate-500 uppercase">Yuborilgan vaqt</p>
                        <p className="text-sm font-bold">Bugun, 11:05</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--m-error)]">
                      <span className="material-symbols-outlined text-sm">priority_high</span>
                      Yuqori xavf belgisi
                    </div>
                    <div className="flex gap-2">
                      <button className="rounded-lg border border-[var(--m-error)]/20 px-4 py-2 text-xs font-bold text-[var(--m-error)] transition-colors hover:bg-[var(--m-error-container)]">Rad etish</button>
                      <button className="rounded-lg border border-[var(--m-outline-variant)] px-4 py-2 text-xs font-bold text-slate-700 transition-all hover:bg-slate-50">Batafsil</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-4 space-y-6">
            <div className="relative overflow-hidden rounded-xl bg-primary p-6 text-white shadow-lg">
              <div className="relative z-10">
                <h4 className="mb-4 text-xs font-label-caps tracking-wider opacity-70 uppercase">Ko&apos;rib chiqish navbatida</h4>
                <div className="mb-6 flex items-end gap-3">
                  <span className="text-4xl font-bold">142</span>
                  <span className="mb-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">+12 yangi</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="opacity-70">Hudud qamrovi</span>
                    <span className="font-bold">88%</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/20"><div className="h-full w-[88%] bg-[var(--m-secondary-fixed)]" /></div>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 opacity-10">
                <span className="material-symbols-outlined text-9xl">monitoring</span>
              </div>
            </div>

            <div className="flex h-[520px] flex-col rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 p-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-primary">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--m-error)]"></span>
                  Jonli ma&apos;lumot oqimi
                </h4>
                <span className="font-data-mono text-[10px] text-slate-400">YANGILANMOQDA...</span>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto p-4">
                {[
                  ["image", "Yangi rasm yuklandi", "Agent R. Soliyev @ Samarqand", "1 daqiqa"],
                  ["gpp_maybe", "GPS nomuvofiqligi", "Tizim bayrog&apos;i @ #912", "4 daqiqa"],
                  ["description", "Tashrif formasi yakunlandi", "Agent M. Aliyev @ Farg&apos;ona", "12 daqiqa"],
                  ["person_add", "Profil tasdiqlandi", "Admin K. Zohidov yangi kiritmani tekshirdi", "18 daqiqa"],
                  ["image", "Batch upload muvaffaqiyatli", "Hudud: Qarshi / 14 ta", "22 daqiqa"],
                ].map(([icon, title, text, time], i) => (
                  <div key={title} className={`cursor-pointer rounded-lg p-3 transition-colors hover:bg-slate-50 ${i === 1 ? "border-l-2 border-[var(--m-error)] bg-[var(--m-error)]/5" : "border-l-2 border-transparent hover:border-primary"}`}>
                    <div className="flex gap-3">
                      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded ${i === 1 ? "bg-[var(--m-error-container)]" : "bg-slate-100"}`}>
                        <span className={`material-symbols-outlined ${i === 1 ? "text-[var(--m-error)]" : "text-slate-400"}`}>{icon}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between">
                          <p className={`truncate text-xs font-bold ${i === 1 ? "text-[var(--m-error)]" : ""}`}>{title}</p>
                          <span className={`text-[10px] ${i === 1 ? "text-[var(--m-error)]/60" : "text-slate-400"}`}>{time}</span>
                        </div>
                        <p className="truncate text-[11px] text-slate-500">{text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="m-4 rounded-lg border border-slate-200 py-2 text-xs font-bold tracking-wider text-slate-500 uppercase transition-colors hover:bg-slate-50">
                To&apos;liq tarix
              </button>
            </div>

            <div className="group relative h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="h-full w-full object-cover grayscale opacity-80 transition-all duration-700 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB32kOoNGAgoiL_iR5BLrUrwL-MjFjZvqLkMWBs34XPv4n3sgErFoy20tNAowBPdX2NynXFMa1NYcQYZew3INTvPYLvJQ5lHRoJ9sMuRBh2YGq0l6O6ei-iKbjYWoycJqc1z5Ch22-I6xBNspWax_g6-Nheih2I1aviCUUbVcadl71jnPUPyLbEqIZODXNqiQUFtwX6Nq51pKTCtLKFkzeUpe5NbP9yphj4pNWlBo1hH0tWAh06lVK8VZIuezhOiHIquJYuNdnKe5s"
                alt="Agentlar taqsimoti xaritasi"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-4">
                <h5 className="text-sm font-bold text-white">Agentlar taqsimoti</h5>
                <p className="text-[10px] text-white/70">12 zona bo&apos;yicha real vaqt GPS kuzatuvi</p>
              </div>
              <div className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-110">
                <span className="material-symbols-outlined text-sm">fullscreen</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
