// src/page/JobApplicationsPage/JobApplicationsPage.tsx
import { useUserFromToken } from "../profile/useUserFromToken";
import { useUserJobOffers } from "../../hooks/useUserJobOffers";

export default function JobApplicationsPage() {
  const user = useUserFromToken();
  const { data, isLoading, isError } = useUserJobOffers(user?.userId ?? 0);

  if (!user) return <p className="text-center text-red-500">No autorizado</p>;
  if (isLoading)
    return <p className="text-center">Cargando postulaciones...</p>;
  if (isError)
    return (
      <p className="text-center text-red-500">Error al cargar postulaciones</p>
    );

  return (
    <div className="p-6 flex flex-wrap justify-center gap-6">
      {data?.map((job) => (
        <div
          key={job.jobOfferId}
          className="bg-white rounded-2xl shadow-lg p-6 max-w-xs w-full border border-gray-200 hover:shadow-2xl transition duration-300"
        >
          <h2 className="text-lg font-bold text-pink-600 mb-1 uppercase tracking-wide">
            {job.companyName}
          </h2>

          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Puesto:</span>{" "}
            {job.position}
          </p>

          <p className="text-sm text-gray-700 mb-2">
            <span className="font-semibold text-gray-900">Descripción:</span>{" "}
            {job.description}
          </p>

          <p className="text-sm text-gray-800 font-medium mb-1">Habilidades:</p>
          <div className="flex flex-wrap gap-2">
            {job.abilities.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-sm rounded-full border border-pink-500 text-pink-600 hover:bg-pink-50 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
