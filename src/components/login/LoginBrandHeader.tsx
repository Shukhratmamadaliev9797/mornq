import { ShieldCheck } from "lucide-react";

export function LoginBrandHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 text-center">
      <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-[var(--m-primary-container)] shadow-sm">
        <ShieldCheck className="h-8 w-8 text-white" />
      </div>
      <h1 className="mb-1 text-[28px] font-bold tracking-tight text-primary">{title}</h1>
      <p className="text-sm text-[var(--m-outline)]">{subtitle}</p>
    </div>
  );
}
