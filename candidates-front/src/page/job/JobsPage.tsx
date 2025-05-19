// src/page/jobs/JobsPage.tsx
import { useUserFromToken } from "../profile/useUserFromToken";
import { useQuery } from "@tanstack/react-query";
import { jobOfferService } from "../../services/jobOfferService";
import type { JobOffer } from "../../types/jobOffer";
import { usePostulate } from "../../hooks/usePostulate";

export default function JobsPage() {
  const user = useUserFromToken();
  const postulate = usePostulate();

  const { data, isLoading, isError } = useQuery<JobOffer[]>({
    queryKey: ["jobOffers", user?.userId],
    queryFn: () => jobOfferService.getMatchingByUser(user!.userId),
    enabled: !!user,
  });

  if (!user) return <p className="text-red-600">No autorizado</p>;
  if (isLoading) return <p>Cargando ofertas...</p>;
  if (isError) return <p>Error al cargar ofertas</p>;

  return (
    <div className="flex flex-wrap gap-6 justify-center items-start p-4">
      {data?.map((job) => (
        <div
          key={job.jobOfferId}
          className="bg-white rounded-xl shadow-md p-6 max-w-sm flex-grow border border-gray-200"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            <span className="font-bold">Nombre empresa:</span> {job.companyName}
          </h2>
          <p className="text-base text-gray-700">
            <span className="font-bold">Puesto:</span> {job.position}
          </p>
          <p className="text-base text-gray-700 mb-3">
            <span className="font-bold">Descripción:</span> {job.description}
          </p>

          {job.abilities.length > 0 && (
            <>
              <p className="text-base text-gray-800 font-semibold mb-1">
                Habilidades:
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {job.abilities.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-sm font-medium border border-pink-500 text-pink-500 bg-pink-50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </>
          )}

          <div className="flex justify-end">
            <button
              onClick={() =>
                postulate.mutate({
                  userId: user.userId,
                  jobOfferId: job.jobOfferId,
                })
              }
              className="px-5 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-lg shadow hover:scale-105 transition text-sm font-semibold"
            >
              Aplicar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
