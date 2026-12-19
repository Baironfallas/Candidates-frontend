import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { authService } from "../../services/authService";
import { useLanguage } from "../../i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { t } = useLanguage();

  const logout = () => {
    authService.logout();
    queryClient.clear();
    navigate({ to: "/", replace: true });
  };

  return (
    <header className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-6 py-4 shadow flex flex-wrap gap-4 items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src="/zorroLogo.jpg"
          alt={t.logoAlt}
          className="w-10 h-10 rounded-full shadow"
        />
        <span className="text-xl font-bold">Lotus</span>
      </div>

      <nav className="flex gap-4 flex-wrap justify-center items-center">
        <NavButton to="/app/profile" text={t.navProfile} />
        <NavButton to="/app/jobs" text={t.navJobs} />
        <NavButton to="/app/applications" text={t.navApplications} />
        <LanguageSwitcher className="border-white hover:bg-white hover:text-pink-600" />
        <button
          onClick={logout}
          className="border border-white px-4 py-2 rounded-md font-semibold transition hover:bg-white hover:text-pink-600"
        >
          {t.logout}
        </button>
      </nav>
    </header>
  );
}

function NavButton({ to, text }: { to: string; text: string }) {
  return (
    <Link
      to={to}
      className="bg-white text-black font-semibold px-4 py-2 rounded-md shadow transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-md hover:text-orange-600"
    >
      {text}
    </Link>
  );
}
