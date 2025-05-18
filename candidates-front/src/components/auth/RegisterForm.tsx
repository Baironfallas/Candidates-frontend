import { useForm } from "@tanstack/react-form";
import { useRegister } from "./useRegister";
import { useNavigate } from "@tanstack/react-router";

export function RegisterForm() {
  const register = useRegister();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      Name: "",
      Surname: "",
      Email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      console.log("Enviando datos:", value);
      try {
        await register.mutateAsync(value);
        console.log("Registro exitoso");
        alert("Registro exitoso, puedes iniciar sesión ahora");
        navigate({ to: "/", replace: true });
      } catch (error) {
        console.error("Error al registrar:", error);
        alert("Ocurrió un error durante el registro");
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-lg overflow-hidden flex w-[800px]">
        <div className="w-1/2 p-8">
          <h2 className="text-2xl font-bold text-gray-800">Register</h2>
          <p className="text-sm text-gray-600 mb-6">
            Create a new account with us
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field name="Name">
              {(field) => (
                <input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 ease-in-out"
                  placeholder="Name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              )}
            </form.Field>

            <form.Field name="Surname">
              {(field) => (
                <input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 ease-in-out"
                  placeholder="Surname"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              )}
            </form.Field>

            <form.Field name="Email">
              {(field) => (
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 ease-in-out"
                  placeholder="Email"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              )}
            </form.Field>

            <form.Field name="password">
              {(field) => (
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 ease-in-out"
                  placeholder="Password"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              )}
            </form.Field>

            <button
              type="submit"
              className="w-full py-3 text-white font-bold rounded-lg bg-gradient-to-r from-orange-400 to-pink-600 hover:opacity-90 transition-all"
            >
              REGISTER
            </button>
          </form>
        </div>

        <div className="w-1/2 bg-gradient-to-br from-orange-400 to-pink-600 text-white p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">Welcome to Lotus</h2>
          <p>
            Join our community and explore the best features we have to offer.
            Your journey starts here.
          </p>
        </div>
      </div>
    </div>
  );
}
