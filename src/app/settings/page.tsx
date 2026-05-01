import { AppShell } from "@/components/layout/AppShell";

export default function Page() {
  return (
    <AppShell contentClassName="flex-1 p-8">
      <div className="w-full">
        <div className="mb-6">
          <h2 className="text-display-lg font-display-lg text-primary">Tizim sozlamalari</h2>
          <p className="mt-1 text-body-base text-[var(--m-outline)]">
            Global tizim konfiguratsiyasi, lokalizatsiya va ma&apos;muriy afzalliklarni boshqaring.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <section className="col-span-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
            <div className="mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">language</span>
              <h3 className="text-body-base font-bold">Til tanlash</h3>
            </div>
            <p className="mb-6 text-body-sm text-[var(--m-outline)]">
              Boshqaruv paneli uchun asosiy interfeys tilini tanlang.
            </p>
            <div className="space-y-2">
              <label className="flex cursor-pointer items-center rounded-lg border border-primary bg-primary/5 p-4 transition-all">
                <input checked className="h-4 w-4 border-slate-300 text-primary focus:ring-primary/20" name="lang" type="radio" value="uz" readOnly />
                <div className="ml-4">
                  <span className="font-semibold text-primary">O&apos;zbek (UZ)</span>
                  <span className="block text-xs text-primary/70">Asosiy tizim tili</span>
                </div>
              </label>
              <label className="flex cursor-pointer items-center rounded-lg border border-slate-200 p-4 transition-all hover:bg-slate-50">
                <input className="h-4 w-4 border-slate-300 text-primary focus:ring-primary/20" name="lang" type="radio" value="ru" readOnly />
                <div className="ml-4">
                  <span className="font-semibold text-slate-700">Русский (RU)</span>
                  <span className="block text-xs text-slate-500">Qo&apos;shimcha til</span>
                </div>
              </label>
            </div>
          </section>

          <section className="col-span-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">info</span>
              <h3 className="text-body-base font-bold">Asosiy konfiguratsiya</h3>
            </div>
            <form className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label className="text-label-caps text-[var(--m-outline)]">TIZIM NOMI</label>
                <input
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  type="text"
                  value="Masofadan Nazorat Tizimi"
                  readOnly
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-label-caps text-[var(--m-outline)]">MA&apos;MURIY HUDUD</label>
                <select className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none">
                  <option>Toshkent shahri</option>
                  <option>Samarqand viloyati</option>
                  <option>Buxoro viloyati</option>
                </select>
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="text-label-caps text-[var(--m-outline)]">OGOHLANTIRISHLAR UCHUN EMAIL</label>
                <input
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  type="email"
                  value="admin@control.gov.uz"
                  readOnly
                />
              </div>
            </form>
          </section>

          <section className="col-span-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">tune</span>
                <h3 className="text-body-base font-bold">Tizim afzalliklari</h3>
              </div>
              <span className="rounded-full bg-[var(--m-secondary-fixed)] px-3 py-1 text-[10px] font-bold tracking-widest text-[var(--m-on-secondary-fixed)] uppercase">
                Global siyosatlar
              </span>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="flex flex-col">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Real vaqt monitoringi</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input checked className="peer sr-only" type="checkbox" readOnly />
                    <div className="h-6 w-11 rounded-full bg-slate-200 peer-checked:bg-[var(--m-primary-container)] peer-focus:ring-4 peer-focus:ring-primary/20 after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
                  </label>
                </div>
                <p className="text-body-sm text-[var(--m-outline)]">Field agentlar va IoT sensorlardan jonli ma&apos;lumot oqimini yoqadi.</p>
              </div>

              <div className="flex flex-col">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Avto-arxivlash</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input className="peer sr-only" type="checkbox" readOnly />
                    <div className="h-6 w-11 rounded-full bg-slate-200 peer-checked:bg-[var(--m-primary-container)] peer-focus:ring-4 peer-focus:ring-primary/20 after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
                  </label>
                </div>
                <p className="text-body-sm text-[var(--m-outline)]">Bajarilgan vazifalarni 30 kundan keyin markaziy arxivga avtomatik o&apos;tkazadi.</p>
              </div>

              <div className="flex flex-col">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Xavfsizlik jurnali</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input checked className="peer sr-only" type="checkbox" readOnly />
                    <div className="h-6 w-11 rounded-full bg-slate-200 peer-checked:bg-[var(--m-primary-container)] peer-focus:ring-4 peer-focus:ring-primary/20 after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
                  </label>
                </div>
                <p className="text-body-sm text-[var(--m-outline)]">Audit va compliance hisobotlari uchun har bir ma&apos;muriy amalni qayd etadi.</p>
              </div>
            </div>
          </section>

          <section className="col-span-12 flex items-center gap-6 rounded-xl border border-slate-200 bg-[var(--m-surface-container-low)] p-6 lg:col-span-6">
            <div className="h-16 w-16 shrink-0 rounded-full border border-slate-100 bg-white shadow-sm flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl text-primary">database</span>
            </div>
            <div>
              <h4 className="font-bold text-primary">Ma&apos;lumotlar bazasi xizmati</h4>
              <p className="text-body-sm text-[var(--m-outline)]">
                So&apos;nggi optimallashtirish 12 kun oldin bajarilgan. So&apos;rovlar tezligini oshirish uchun qo&apos;lda optimallashtirishni ishga tushiring.
              </p>
              <button className="mt-4 flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                Optimallashtirishni ishga tushirish
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </section>

          <section className="col-span-12 flex items-center gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div className="h-16 w-16 shrink-0 rounded-full border border-[color:var(--m-error-container)]/30 bg-[var(--m-error-container)]/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl text-error">lock</span>
            </div>
            <div>
              <h4 className="font-bold text-[var(--m-on-error-container)]">Kengaytirilgan xavfsizlik</h4>
              <p className="text-body-sm text-[var(--m-outline)]">
                Barcha ma&apos;muriy akkauntlar uchun ikki bosqichli autentifikatsiya va IP whitelist sozlamalarini boshqaring.
              </p>
              <button className="mt-4 flex items-center gap-1 text-sm font-bold text-error hover:underline">
                Xavfsizlik markaziga o&apos;tish
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </section>
        </div>

        <div className="mt-8 flex items-center justify-end gap-4 border-t border-slate-200 pt-6">
          <button className="rounded-lg border border-slate-200 px-8 py-4 font-semibold text-primary transition-colors hover:bg-slate-50">
            O&apos;zgarishlarni bekor qilish
          </button>
          <button className="rounded-lg bg-primary px-8 py-4 font-semibold text-white shadow-md shadow-primary/10 transition-all hover:bg-[var(--m-primary-container)] active:scale-[0.98]">
            Konfiguratsiyani saqlash
          </button>
        </div>
      </div>
    </AppShell>
  );
}
