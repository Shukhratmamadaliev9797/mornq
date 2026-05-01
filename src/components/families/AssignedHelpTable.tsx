import { HandHeart } from "lucide-react";

type AssignedHelp = { type: string; date: string; amount: string; status: string; statusTone: string };

export function AssignedHelpTable({ rows }: { rows: AssignedHelp[] }) {
  return (
    <div className="rounded-xl border border-border bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <h3 className="flex items-center gap-2 font-semibold text-slate-800">
          <HandHeart className="h-4 w-4 text-primary" />
          Tayinlangan Yordamlar
        </h3>
        <span className="cursor-pointer text-xs font-bold text-primary hover:underline">Barchasini ko&apos;rish</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-xs text-slate-500 uppercase">Yordam Turi</th>
              <th className="px-6 py-3 text-xs text-slate-500 uppercase">Sana</th>
              <th className="px-6 py-3 text-xs text-slate-500 uppercase">Summa/Miqdor</th>
              <th className="px-6 py-3 text-xs text-slate-500 uppercase">Holat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((r) => (
              <tr key={`${r.type}-${r.date}`} className="transition-colors hover:bg-slate-50/50">
                <td className="px-6 py-4 text-slate-700 font-medium">{r.type}</td>
                <td className="px-6 py-4 text-slate-500 text-sm">{r.date}</td>
                <td className="px-6 py-4 text-slate-700 text-sm">{r.amount}</td>
                <td className="px-6 py-4"><span className={`rounded px-2 py-1 text-[11px] font-bold ${r.statusTone}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
