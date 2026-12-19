import { useForm } from "@tanstack/react-form";
import { useRegister } from "../hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "react-toastify";
import { useLanguage } from "../i18n/LanguageContext";
import LanguageSwitcher from "../components/layout/LanguageSwitcher";

const inputClass =
  "w-full px-4 py-3 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 ease-in-out";

function FieldError({ errors }: { errors: unknown[] }) {
  if (!errors.length) return null;
  return <p className="text-xs text-red-600 mt-1">{errors.join(", ")}</p>;
}

export default function RegisterPage() {
  const register = useRegister();
  const navigate = useNavigate();
  const { t, apiError } = useLanguage();

  const form = useForm({
    defaultValues: {
      name: "",
      surname: "",
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      try {
        await register.mutateAsync(value);
        toast.success(t.registerSuccess);
        navigate({ to: "/", replace: true });
      } catch (error) {
        toast.error(apiError(error, t.registerError));
      }
    },
  });

  return (
    <div className="relative min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <LanguageSwitcher className="absolute top-4 right-4 bg-white border-gray-300 text-gray-700 hover:border-pink-500 hover:text-pink-600" />

      <div className="bg-white shadow-xl rounded-lg overflow-hidden flex w-full max-w-3xl">
        <div className="w-full md:w-1/2 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-800">{t.registerTitle}</h2>
          <p className="text-sm text-gray-600 mb-6">{t.registerSubtitle}</p>

          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field
              name="name"
              validators={{
                onChange: ({ value }) => (value.trim() ? undefined : t.nameRequired),
              }}
            >
              {(field) => (
                <div>
                  <input
                    className={inputClass}
                    placeholder={t.namePlaceholder}
                    autoComplete="given-name"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.Field>

            <form.Field
              name="surname"
              validators={{
                onChange: ({ value }) => (value.trim() ? undefined : t.surnameRequired),
              }}
            >
              {(field) => (
                <div>
                  <input
                    className={inputClass}
                    placeholder={t.surnamePlaceholder}
                    autoComplete="family-name"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.Field>

            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) =>
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : t.invalidEmail,
              }}
            >
              {(field) => (
                <div>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder={t.emailPlaceholder}
                    autoComplete="email"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.Field>

            <form.Field
              name="password"
              validators={{
                onChange: ({ value }) => (value.length >= 8 ? undefined : t.passwordMin),
              }}
            >
              {(field) => (
                <div>
                  <input
                    type="password"
                    className={inputClass}
                    placeholder={t.passwordPlaceholder}
                    autoComplete="new-password"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  <FieldError errors={field.state.meta.errors} />
                </div>
              )}
            </form.Field>

            <button
              type="submit"
              disabled={register.isPending}
              className="w-full py-3 text-white font-bold rounded-lg bg-gradient-to-r from-orange-400 to-pink-600 hover:opacity-90 transition-all disabled:opacity-50"
            >
              {register.isPending ? t.registering : t.registerButton}
            </button>

            <p className="text-center text-sm text-gray-600">
              {t.haveAccount}{" "}
              <button
                type="button"
                onClick={() => navigate({ to: "/" })}
                className="text-pink-600 font-semibold hover:underline"
              >
                {t.loginLink}
              </button>
            </p>
          </form>
        </div>

        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-orange-400 to-pink-600 text-white p-8 flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">{t.registerPanelTitle}</h2>
          <p>{t.registerPanelText}</p>
        </div>
      </div>
    </div>
  );
}
