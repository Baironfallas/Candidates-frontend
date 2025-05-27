import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-6 py-4 shadow flex items-center justify-between">
      {/* Branding: logo + nombre */}
      <div className="flex items-center gap-3">
        <img
          src="/zorroLogo.jpg"
          alt="Lotus logo"
          className="w-10 h-10 rounded-full shadow"
        />
        <span className="text-xl font-bold">Lotus</span>
      </div>

      {/* Botones de navegación */}
      <nav className="flex gap-4 flex-wrap justify-center">
        <NavButton to="/app/profile" text="Mi perfil" />
        <NavButton to="/app/jobs" text="Ver Ofertas" />
        <NavButton to="/app/applications" text="Ver mis postulaciones" />
      </nav>
    </header>
  );
}

//componentes reutilizable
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
