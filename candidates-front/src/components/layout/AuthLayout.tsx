import type { ReactNode } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "../../i18n/LanguageContext";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  panelTitle: string;
  panelText: string;
  children: ReactNode;
};

export default function AuthLayout({ title, subtitle, panelTitle, panelText, children }: AuthLayoutProps) {
  const { t } = useLanguage();

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-orange-500 to-pink-600 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-black/10 blur-2xl" />

        <div className="relative flex items-center gap-3">
          <img src="/zorroLogo.jpg" alt={t.logoAlt} className="h-11 w-11 rounded-full ring-2 ring-white/40" />
          <span className="text-xl font-bold">Lotus</span>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-bold leading-tight">{panelTitle}</h2>
          <p className="mt-4 text-lg text-white/85">{panelText}</p>
        </div>

        <p className="relative text-sm text-white/70">© {new Date().getFullYear()} Lotus</p>
      </aside>

      <main className="flex flex-col px-4 py-6 sm:px-8">
        <div className="flex justify-end gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <img src="/zorroLogo.jpg" alt={t.logoAlt} className="mb-6 h-14 w-14 rounded-full lg:hidden" />
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mb-8 mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
