// src/components/auth/LoginForm.tsx
import { useForm } from "@tanstack/react-form";
import { useLogin } from "./useLogin";
import { useNavigate } from "@tanstack/react-router";

export function LoginForm() {
  const login = useLogin();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      Email: "",
      Password: "",
    },
    onSubmit: async ({ value }) => {
      try {
        await login.mutateAsync(value);
        navigate({ to: "/app/profile" }); // ✅ Redirección después de login
      } catch (err) {
        if (err instanceof Error) {
          alert(err.message);
        } else {
          alert("Ocurrió un error desconocido");
        }
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="flex w-full max-w-3xl rounded-2xl shadow-md overflow-hidden bg-white">
        <div className="w-full md:w-1/2 p-6 sm:p-8">
          <div className="flex flex-col items-center">
            <img
              src="/zorroLogo.jpg"
              alt="Lotus Logo"
              className="w-24 h-24 object-contain mb-3 rounded-full"
            />
            <h2 className="text-xl font-semibold text-gray-800 mb-1 text-center">
              We are The Lotus Team
            </h2>
            <p className="text-gray-500 text-sm text-center mb-4">
              Please login to your account
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field name="Email">
              {(field) => (
                <input
                  type="text"
                  placeholder="Email"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              )}
            </form.Field>

            <form.Field name="Password">
              {(field) => (
                <input
                  type="password"
                  placeholder="Password"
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
              className="w-full py-2 text-sm font-bold text-white rounded-lg bg-gradient-to-r from-orange-400 to-pink-600 hover:opacity-90 transition"
            >
              {login.isPending ? "Ingresando..." : "LOG IN"}
            </button>

            <p className="text-xs text-center text-gray-600 hover:underline cursor-pointer">
              Forgot password?
            </p>

            <div className="text-center mt-2 text-sm">
              <span className="text-gray-600 mr-1">Don't have an account?</span>
              <button
                type="button"
                onClick={() => navigate({ to: "/register" })}
                className="border border-pink-500 text-pink-500 px-3 py-1 rounded-lg hover:bg-pink-50 transition"
              >
                REGISTER
              </button>
            </div>
          </form>
        </div>

        {/* Branding visual */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-orange-400 to-pink-600 text-white p-6 sm:p-8 flex-col justify-center rounded-l-none rounded-r-2xl">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">
            We are more than just a company
          </h2>
          <p className="text-sm leading-relaxed">
            Join a platform where your skills meet real opportunities. At Lotus,
            we help you connect with companies looking for your unique talent.
            Start your journey today.
          </p>
        </div>
      </div>
    </div>
  );
}
