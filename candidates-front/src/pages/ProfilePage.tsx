import SkillsCard from "../components/skills/SkillsCard";
import { useUserFromToken } from "../hooks/useUserFromToken";
import { useLanguage } from "../i18n/LanguageContext";

export default function ProfilePage() {
  const user = useUserFromToken();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col md:flex-row gap-6 px-4 py-8 items-center md:items-start">
      <div className="w-full md:w-2/3 bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center space-y-4">
        <img
          src="/avatarZorro.jpg"
          alt={t.avatarAlt}
          className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-orange-500 shadow-lg object-cover"
        />

        <div className="space-y-2 text-gray-800 text-sm md:text-base">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            {t.profileTitle}
          </h1>

          {user ? (
            <>
              <p>
                <strong>{t.nameLabel}:</strong> {user.name}
              </p>
              <p>
                <strong>{t.surnameLabel}:</strong> {user.surname}
              </p>
              <p>
                <strong>{t.emailLabel}:</strong> {user.email}
              </p>
            </>
          ) : (
            <p className="text-red-600">
              {t.profileError}
            </p>
          )}
        </div>
      </div>

      <div className="w-full md:w-1/3 flex justify-center">
        <SkillsCard />
      </div>
    </div>
  );
}
