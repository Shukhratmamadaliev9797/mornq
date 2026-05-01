import { Edit, Users } from "lucide-react";

type FamilyProfile = {
  idLabel: string;
  title: string;
  subtitle: string;
  badges: string[];
  head: string;
  members: string;
  socialStatus: string;
};

export function FamilyProfileCard({ profile }: { profile: FamilyProfile }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <div className="flex items-start justify-between border-b border-border p-6">
        <div className="flex gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[var(--m-primary-container)]/10 text-[var(--m-primary-container)]">
            <Users className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-primary">{profile.title}</h2>
            <p className="text-sm text-slate-500">{profile.idLabel} • {profile.subtitle}</p>
            <div className="mt-3 flex gap-2">
              {profile.badges.map((badge) => (
                <span key={badge} className="rounded-full px-3 py-1 text-xs font-bold uppercase text-blue-700 bg-blue-50">{badge}</span>
              ))}
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90">
          <Edit className="h-4 w-4" />
          Tahrirlash
        </button>
      </div>
      <div className="grid grid-cols-1 divide-y divide-slate-100 p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="p-6 text-center"><p className="mb-1 text-xs uppercase tracking-wide text-slate-400">Oila boshi</p><p className="font-bold text-slate-800">{profile.head}</p></div>
        <div className="p-6 text-center"><p className="mb-1 text-xs uppercase tracking-wide text-slate-400">A&apos;zolar soni</p><p className="font-bold text-slate-800">{profile.members}</p></div>
        <div className="p-6 text-center"><p className="mb-1 text-xs uppercase tracking-wide text-slate-400">Ijtimoiy holat</p><p className="font-bold text-primary">{profile.socialStatus}</p></div>
      </div>
    </div>
  );
}
