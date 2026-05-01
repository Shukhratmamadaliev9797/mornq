type Row = {
  name: string;
  email: string;
  role: string;
  assigned: string;
  district: string;
  status: string;
  statusClass: string;
  avatar: string;
};

export function EmployeesTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-slate-50">
            <th className="px-6 py-4 text-xs text-slate-500 uppercase">Xodim nomi</th>
            <th className="px-6 py-4 text-xs text-slate-500 uppercase">Lavozim</th>
            <th className="px-6 py-4 text-xs text-slate-500 uppercase">Biriktirilgan oilalar</th>
            <th className="px-6 py-4 text-xs text-slate-500 uppercase">Tuman</th>
            <th className="px-6 py-4 text-xs text-slate-500 uppercase">Holat</th>
            <th className="px-6 py-4 text-right text-xs text-slate-500 uppercase">Amallar</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.email} className="group transition-colors hover:bg-slate-50">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={row.avatar} alt="Xodim rasmi" className="h-10 w-10 rounded-lg object-cover" />
                  <div>
                    <p className="font-semibold text-blue-900">{row.name}</p>
                    <p className="text-xs text-slate-500">{row.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-sm font-medium text-slate-700">{row.role}</td>
              <td className="px-6 py-4">
                <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">{row.assigned}</span>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">{row.district}</td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${row.statusClass}`}>{row.status}</span>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="rounded bg-primary px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-blue-800">
                  Oilaga biriktirish
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
