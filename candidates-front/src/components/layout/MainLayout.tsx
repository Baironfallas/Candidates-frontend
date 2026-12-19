import { useState } from "react";
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { authService, getCurrentUser } from "../../services/authService";
import { useLanguage } from "../../i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import {
  BriefcaseIcon,
  ClipboardIcon,
  LogOutIcon,
  MenuIcon,
  ShieldIcon,
  UserIcon,
  XIcon,
} from "../ui/Icons";
import { buttonClass } from "../ui/styles";

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen lg:flex">
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-slate-200 bg-white transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onNavigate={() => setMenuOpen(false)} />
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 lg:hidden">
          <Brand />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t.openMenu}
            className={buttonClass("ghost", "px-2.5")}
          >
            <MenuIcon />
          </button>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Brand() {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-3">
      <img src="/zorroLogo.jpg" alt={t.logoAlt} className="h-9 w-9 rounded-full" />
      <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-xl font-bold text-transparent">
        Lotus
      </span>
    </div>
  );
}

function Sidebar({ onNavigate }: { onNavigate: () => void }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useLanguage();
  const user = getCurrentUser();

  const logout = () => {
    authService.logout();
    queryClient.clear();
    navigate({ to: "/", replace: true });
  };

  const links = [
    { to: "/app/profile", label: t.navProfile, icon: <UserIcon /> },
    { to: "/app/jobs", label: t.navJobs, icon: <BriefcaseIcon /> },
    { to: "/app/applications", label: t.navApplications, icon: <ClipboardIcon /> },
    ...(user?.isAdmin ? [{ to: "/app/admin", label: t.navAdmin, icon: <ShieldIcon /> }] : []),
  ];

  return (
    <div className="flex h-full flex-col p-4">
      <div className="flex items-center justify-between px-2 py-2">
        <Brand />
        <button
          type="button"
          onClick={onNavigate}
          aria-label={t.closeMenu}
          className={buttonClass("ghost", "px-2.5 lg:hidden")}
        >
          <XIcon />
        </button>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            activeProps={{
              className:
                "!bg-gradient-to-r from-orange-500/10 to-pink-600/10 !text-pink-700 dark:!text-pink-300",
            }}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        {user && (
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-pink-600 text-sm font-bold text-white">
              {user.name.charAt(0)}
              {user.surname.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {user.name} {user.surname}
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={logout}
            className={buttonClass("ghost", "ml-auto text-red-600 dark:text-red-400")}
          >
            <LogOutIcon />
            {t.logout}
          </button>
        </div>
      </div>
    </div>
  );
}
