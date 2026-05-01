import { LanguageSwitcher } from "@/components/login/LanguageSwitcher";
import { LoginBrandHeader } from "@/components/login/LoginBrandHeader";
import { LoginDecorativeMark } from "@/components/login/LoginDecorativeMark";
import { LoginFooterHelp } from "@/components/login/LoginFooterHelp";
import { LoginFormCard } from "@/components/login/LoginFormCard";
import { loginPageContent } from "@/constants/mock-data";

export default function LoginPage() {
  return (
    <div className="login-surface-bg relative flex min-h-screen items-center justify-center px-4 py-8">
      <LanguageSwitcher languages={loginPageContent.languages} />

      <main className="w-full max-w-[440px]">
        <LoginBrandHeader title={loginPageContent.title} subtitle={loginPageContent.subtitle} />
        <LoginFormCard content={loginPageContent.form} />
        <LoginFooterHelp
          text={loginPageContent.supportText}
          linkLabel={loginPageContent.supportLinkLabel}
          legal={loginPageContent.legalText}
          emblemUrl={loginPageContent.emblemUrl}
        />
      </main>

      <LoginDecorativeMark />
    </div>
  );
}
