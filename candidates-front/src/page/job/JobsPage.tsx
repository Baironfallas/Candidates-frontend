import { useApply, useMatchingJobOffers } from "../../hooks/useJobOffers";
import { JobCard } from "../../components/jobs/JobCard";

export default function JobsPage() {
  const apply = useApply();
  const { data, isLoading, isError } = useMatchingJobOffers();

  if (isLoading) return <p>Cargando ofertas...</p>;
  if (isError) return <p>Error al cargar ofertas</p>;
  if (!data?.length)
    return (
      <p className="text-center text-gray-600">
        No hay ofertas que coincidan con tus habilidades. Agrega más en tu perfil.
      </p>
    );

  return (
    <div className="flex flex-wrap gap-6 justify-center items-stretch p-4">
      {data.map((job) => (
        <JobCard
          key={job.jobOfferId}
          offer={job}
          isApplying={apply.isPending && apply.variables === job.jobOfferId}
          onApply={() => apply.mutate(job.jobOfferId)}
        />
      ))}
    </div>
  );
}
