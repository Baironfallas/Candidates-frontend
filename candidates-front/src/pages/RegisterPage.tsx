import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "react-toastify";
import { useRegister } from "../hooks/useAuth";
import { useLanguage } from "../i18n/LanguageContext";
import AuthLayout from "../components/layout/AuthLayout";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Field";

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
    <AuthLayout
      title={t.registerTitle}
      subtitle={t.registerSubtitle}
      panelTitle={t.registerPanelTitle}
      panelText={t.registerPanelText}
    >
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <form.Field
            name="name"
            validators={{ onChange: ({ value }) => (value.trim() ? undefined : t.nameRequired) }}
          >
            {(field) => (
              <Input
                label={t.namePlaceholder}
                autoComplete="given-name"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                errors={field.state.meta.errors}
              />
            )}
          </form.Field>

          <form.Field
            name="surname"
            validators={{ onChange: ({ value }) => (value.trim() ? undefined : t.surnameRequired) }}
          >
            {(field) => (
              <Input
                label={t.surnamePlaceholder}
                autoComplete="family-name"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                errors={field.state.meta.errors}
              />
            )}
          </form.Field>
        </div>

        <form.Field
          name="email"
          validators={{
            onChange: ({ value }) =>
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : t.invalidEmail,
          }}
        >
          {(field) => (
            <Input
              label={t.emailPlaceholder}
              type="email"
              autoComplete="email"
              placeholder={t.emailExample}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <form.Field
          name="password"
          validators={{ onChange: ({ value }) => (value.length >= 8 ? undefined : t.passwordMin) }}
        >
          {(field) => (
            <Input
              label={t.passwordPlaceholder}
              type="password"
              autoComplete="new-password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              errors={field.state.meta.errors}
            />
          )}
        </form.Field>

        <Button type="submit" disabled={register.isPending} className="w-full py-2.5">
          {register.isPending ? t.registering : t.registerButton}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        {t.haveAccount}{" "}
        <Link to="/" className="font-semibold text-pink-600 hover:underline dark:text-pink-400">
          {t.loginLink}
        </Link>
      </p>
    </AuthLayout>
  );
}
