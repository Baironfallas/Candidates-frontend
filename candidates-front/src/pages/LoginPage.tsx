import { useForm } from "@tanstack/react-form";
import { useLogin } from "../hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "react-toastify";
import { useLanguage } from "../i18n/LanguageContext";
import LanguageSwitcher from "../components/layout/LanguageSwitcher";

export default function LoginPage() {
  const login = useLogin();
  const navigate = useNavigate();
  const { t, apiError } = useLanguage();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      try {
        await login.mutateAsync(value);
        navigate({ to: "/app/profile" });
      } catch (err) {
        toast.error(apiError(err, t.loginError));
      }
    },
  });

  return (
    <div className="relative min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <LanguageSwitcher className="absolute top-4 right-4 bg-white border-gray-300 text-gray-700 hover:border-pink-500 hover:text-pink-600" />

      <div className="flex w-full max-w-3xl rounded-2xl shadow-md overflow-hidden bg-white">
        <div className="w-full md:w-1/2 p-6 sm:p-8">
          <div className="flex flex-col items-center">
            <img
              src="/zorroLogo.jpg"
              alt={t.logoAlt}
              className="w-24 h-24 object-contain mb-3 rounded-full"
            />
            <h2 className="text-xl font-semibold text-gray-800 mb-1 text-center">
              {t.loginTitle}
            </h2>
            <p className="text-gray-500 text-sm text-center mb-4">
              {t.loginSubtitle}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field name="email">
              {(field) => (
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.emailPlaceholder}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              )}
            </form.Field>

            <form.Field name="password">
              {(field) => (
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder={t.passwordPlaceholder}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              )}
            </form.Field>

            <button
              type="submit"
              disabled={login.isPending}
              className="w-full py-2 text-sm font-bold text-white rounded-lg bg-gradient-to-r from-orange-400 to-pink-600 hover:opacity-90 transition disabled:opacity-50"
            >
              {login.isPending ? t.loggingIn : t.loginButton}
            </button>

            <div className="text-center mt-2 text-sm">
              <span className="text-gray-600 mr-1">{t.noAccount}</span>
              <button
                type="button"
                onClick={() => navigate({ to: "/register" })}
                className="border border-pink-500 text-pink-500 px-3 py-1 rounded-lg hover:bg-pink-50 transition"
              >
                {t.registerButton}
              </button>
            </div>
          </form>
        </div>

        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-orange-400 to-pink-600 text-white p-6 sm:p-8 flex-col justify-center rounded-l-none rounded-r-2xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">
            {t.loginPanelTitle}
          </h2>
          <p className="text-sm leading-relaxed">{t.loginPanelText}</p>
        </div>
      </div>
    </div>
  );
}
