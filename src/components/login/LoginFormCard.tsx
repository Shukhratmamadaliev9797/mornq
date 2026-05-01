"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Lock, Send, UserRound, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type LoginFormContent = {
  heading: string;
  description: string;
  usernameLabel: string;
  usernamePlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  forgotPasswordLabel: string;
  submitLabel: string;
  separatorLabel: string;
  telegramLabel: string;
};

export function LoginFormCard({ content }: { content: LoginFormContent }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (username === "admin" && password === "admin123") {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("mornq_auth", "ok");
        document.cookie = "mornq_auth=ok; Path=/; Max-Age=86400; SameSite=Lax";
      }
      setError("");
      router.push("/dashboard");
      return;
    }

    setError("Login yoki parol noto'g'ri. Tekshirib qayta urinib ko'ring.");
  };

  return (
    <Card className="w-full border-[var(--m-outline-variant)] bg-[var(--m-surface-container-lowest)] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-[var(--m-on-surface)]">{content.heading}</CardTitle>
        <p className="text-sm text-[var(--m-outline)]">{content.description}</p>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold tracking-wide text-[var(--m-on-surface-variant)]" htmlFor="username">
              {content.usernameLabel}
            </label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--m-outline)]" />
              <Input
                id="username"
                className="h-11 border-[var(--m-outline-variant)] bg-[var(--m-surface-container-low)] pl-10"
                placeholder={content.usernamePlaceholder}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-end justify-between gap-2">
              <label className="text-xs font-semibold tracking-wide text-[var(--m-on-surface-variant)]" htmlFor="password">
                {content.passwordLabel}
              </label>
              <Link href="#" className="text-[11px] font-semibold text-primary hover:underline">
                {content.forgotPasswordLabel}
              </Link>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--m-outline)]" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                className="h-11 border-[var(--m-outline-variant)] bg-[var(--m-surface-container-low)] px-10"
                placeholder={content.passwordPlaceholder}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--m-outline)] hover:text-primary"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {error ? (
            <p className="rounded-md border border-[var(--m-error-container)] bg-[var(--m-error-container)]/40 px-3 py-2 text-xs font-medium text-[var(--m-on-error-container)]">
              {error}
            </p>
          ) : null}

          <Button type="submit" className="h-11 w-full justify-center gap-2 font-semibold shadow-sm">
            {content.submitLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--m-outline-variant)]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[var(--m-surface-container-lowest)] px-3 text-[11px] font-semibold tracking-wide text-[var(--m-outline)]">
                {content.separatorLabel}
              </span>
            </div>
          </div>

          <Button type="button" variant="outline" className="h-11 w-full gap-2 border-[var(--m-outline-variant)] bg-[var(--m-surface-container-low)] text-primary hover:bg-[var(--m-surface-container)]">
            <Send className="h-4 w-4" />
            {content.telegramLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
