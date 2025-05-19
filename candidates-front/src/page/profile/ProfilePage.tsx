import CardHabilities from "../../components/hability/CardHabilities";
import { useUserFromToken } from "./useUserFromToken";

export default function ProfilePage() {
  const user = useUserFromToken();

  return (
    <div className="flex flex-col md:flex-row gap-6 px-4 py-8 items-center md:items-start">
      {/* Sección izquierda: Información del usuario */}
      <div className="w-full md:w-2/3 bg-white p-6 rounded-xl shadow-md flex flex-col items-center text-center space-y-4">
        {/* Imagen de perfil */}
        <img
          src="/avatarZorro.jpg"
          alt="Foto de perfil"
          className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-orange-500 shadow-lg object-cover"
        />

        <div className="space-y-2 text-gray-800 text-sm md:text-base">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">
            Bienvenido a tu perfil
          </h1>

          {user ? (
            <>
              <p>
                <strong>Nombre:</strong> {user.name}
              </p>
              <p>
                <strong>Apellido:</strong> {user.surname}
              </p>
              <p>
                <strong>Correo:</strong> {user.email}
              </p>
            </>
          ) : (
            <p className="text-red-600">
              No se pudo obtener la información del usuario.
            </p>
          )}
        </div>
      </div>

      {/* Sección derecha: Habilidades */}
      <div className="w-full md:w-1/3 flex justify-center">
        <CardHabilities />
      </div>
    </div>
  );
}
