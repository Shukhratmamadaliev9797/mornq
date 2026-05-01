import Link from "next/link";

export function LoginFooterHelp({
  text,
  linkLabel,
  legal,
  emblemUrl,
}: {
  text: string;
  linkLabel: string;
  legal: string;
  emblemUrl: string;
}) {
  return (
    <div className="mt-8 flex flex-col items-center gap-2 text-center">
      <p className="text-sm text-[var(--m-outline)]">
        {text} <Link href="#" className="font-semibold text-primary hover:underline">{linkLabel}</Link>
      </p>
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={emblemUrl} alt="Uzbekistan Emblem" className="h-8 w-auto opacity-80" />
        <span className="h-4 w-px bg-[var(--m-outline-variant)]" />
        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--m-outline)]">{legal}</p>
      </div>
    </div>
  );
}
