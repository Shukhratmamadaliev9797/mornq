import { CheckCircle2, Home } from "lucide-react";

type TimelineItem = { title: string; time: string; text: string; done?: boolean };

export function VisitTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <h3 className="mb-8 flex items-center gap-2 font-semibold text-slate-800">
        <span className="text-primary">●</span>
        Tashriflar Tarixi
      </h3>
      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-100">
        {items.map((item) => (
          <div key={`${item.title}-${item.time}`} className="relative flex items-start gap-6">
            <div className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-slate-50 shadow-sm ring-1 ring-slate-100">
              {item.done ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Home className="h-4 w-4 text-slate-400" />}
            </div>
            <div className="ml-12">
              <div className="mb-1 flex items-center gap-2">
                <p className="text-sm font-bold text-slate-800">{item.title}</p>
                <span className="text-xs text-slate-400">{item.time}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
