import { Button } from "@/components/ui/button";

type LanguageOption = {
  code: string;
  label: string;
  isActive?: boolean;
};

export function LanguageSwitcher({ languages }: { languages: LanguageOption[] }) {
  return (
    <div className="fixed right-6 top-6 z-20 flex gap-1 rounded-lg border border-[var(--m-outline-variant)] bg-[var(--m-surface-container-low)] p-1">
      {languages.map((language) => (
        <Button
          key={language.code}
          size="sm"
          variant={language.isActive ? "default" : "ghost"}
          className={language.isActive ? "text-white" : "text-[var(--m-on-surface-variant)] hover:bg-[var(--m-surface-variant)]"}
        >
          {language.label}
        </Button>
      ))}
    </div>
  );
}
