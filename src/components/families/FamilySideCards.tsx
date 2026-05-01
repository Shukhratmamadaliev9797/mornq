import { MapPin, MessageCircle } from "lucide-react";

type SideData = {
  locationText: string;
  mapImage: string;
  employeeName: string;
  employeeRole: string;
  employeePhone: string;
  employeeRegion: string;
  monitoringUpdated: string;
  monitoringNext: string;
};

export function FamilySideCards({ data }: { data: SideData }) {
  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">Joylashuv</h3>
          <button className="text-[11px] font-bold uppercase text-primary">Kattalashtirish</button>
        </div>
        <div className="relative h-[240px] bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.mapImage} alt="Xarita ko'rinishi" className="h-full w-full object-cover grayscale opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center"><MapPin className="h-12 w-12 text-primary drop-shadow-lg" /></div>
          <div className="absolute right-4 bottom-4 left-4 rounded-lg border border-slate-100 bg-white p-3 shadow-lg">
            <p className="text-xs font-bold text-slate-800">Manzil:</p>
            <p className="text-xs text-slate-600">{data.locationText}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <h3 className="mb-5 text-sm font-semibold text-slate-800">Mas&apos;ul Xodim</h3>
        <div className="mb-6 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full border-2 border-primary/10 bg-slate-100" />
          <div>
            <p className="font-bold text-slate-800">{data.employeeName}</p>
            <p className="text-xs text-slate-500">{data.employeeRole}</p>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <p><span className="text-slate-400">Telefon:</span> {data.employeePhone}</p>
          <p><span className="text-slate-400">Hudud:</span> {data.employeeRegion}</p>
        </div>
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-border py-2 text-sm font-medium text-slate-700 transition-all hover:bg-slate-50">
          <MessageCircle className="h-4 w-4" />
          Bog&apos;lanish
        </button>
      </div>

      <div className="relative overflow-hidden rounded-xl bg-primary p-6 text-white shadow-lg">
        <div className="pointer-events-none absolute -right-4 -bottom-4 opacity-10">
          <span className="text-[120px]">✓</span>
        </div>
        <h3 className="relative z-10 mb-4 text-lg font-bold">Monitoring Statusi</h3>
        <div className="relative z-10 space-y-4 text-sm">
          <p><span className="text-white/70">Oxirgi yangilanish:</span> {data.monitoringUpdated}</p>
          <p><span className="text-white/70">Keyingi tashrif:</span> {data.monitoringNext}</p>
          <div className="h-1.5 w-full rounded-full bg-white/20"><div className="h-full w-[85%] rounded-full bg-white" /></div>
          <p className="text-xs text-white/80">Yillik reja 85% ga bajarildi</p>
        </div>
      </div>
    </div>
  );
}
