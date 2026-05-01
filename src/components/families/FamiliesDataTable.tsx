"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type Row = {
  id: string;
  headName: string;
  members: string;
  initials: string;
  initialsTone: string;
  region: string;
  status: string;
  statusTone: string;
  lastVisit: string;
  href: string;
};

export function FamiliesDataTable({ rows }: { rows: Row[] }) {
  const router = useRouter();

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-slate-50 text-slate-600">
            <th className="border-b border-border px-6 py-4 text-xs font-semibold uppercase tracking-wide">Oila ID</th>
            <th className="border-b border-border px-6 py-4 text-xs font-semibold uppercase tracking-wide">Oila boshlig’i</th>
            <th className="border-b border-border px-6 py-4 text-xs font-semibold uppercase tracking-wide">Hudud</th>
            <th className="border-b border-border px-6 py-4 text-xs font-semibold uppercase tracking-wide">Holat</th>
            <th className="border-b border-border px-6 py-4 text-xs font-semibold uppercase tracking-wide">So’nggi tashrif</th>
            <th className="border-b border-border px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide">Amallar</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr
              key={row.id}
              className="group cursor-pointer transition-colors hover:bg-slate-50/50"
              onClick={() => router.push(row.href)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  router.push(row.href);
                }
              }}
              tabIndex={0}
              role="link"
              aria-label={`${row.headName} tafsilotlari`}
            >
              <td className="px-6 py-4 font-mono text-sm font-medium text-blue-900">{row.id}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${row.initialsTone}`}>{row.initials}</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{row.headName}</p>
                    <p className="text-xs text-slate-500">{row.members}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">{row.region}</td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${row.statusTone}`}>{row.status}</span>
              </td>
              <td className="px-6 py-4 text-sm text-slate-500">{row.lastVisit}</td>
              <td className="px-6 py-4 text-right">
                <Link
                  href={row.href}
                  onClick={(event) => event.stopPropagation()}
                  className="text-xs font-bold uppercase tracking-wider text-primary hover:underline underline-offset-4"
                >
                  Tafsilotlar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
