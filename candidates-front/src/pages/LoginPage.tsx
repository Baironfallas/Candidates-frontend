import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "react-toastify";
import { useLogin } from "../hooks/useAuth";
import { useLanguage } from "../i18n/LanguageContext";
import AuthLayout from "../components/layout/AuthLayout";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Field";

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
    <AuthLayout
      title={t.loginTitle}
      subtitle={t.loginSubtitle}
      panelTitle={t.loginPanelTitle}
      panelText={t.loginPanelText}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        <form.Field name="email">
          {(field) => (
            <Input
              label={t.emailPlaceholder}
              type="email"
              required
              autoComplete="email"
              placeholder={t.emailExample}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>

        <form.Field name="password">
          {(field) => (
            <Input
              label={t.passwordPlaceholder}
              type="password"
              required
              autoComplete="current-password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          )}
        </form.Field>

        <Button type="submit" disabled={login.isPending} className="w-full py-2.5">
          {login.isPending ? t.loggingIn : t.loginButton}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        {t.noAccount}{" "}
        <Link to="/register" className="font-semibold text-pink-600 hover:underline dark:text-pink-400">
          {t.registerLink}
        </Link>
      </p>
    </AuthLayout>
  );
}
