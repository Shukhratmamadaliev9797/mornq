import { Shield } from "lucide-react";

export function LoginDecorativeMark() {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 hidden p-6 opacity-20 md:block">
      <Shield className="h-[120px] w-[120px] text-primary" />
    </div>
  );
}
