import { useApply, useMatchingJobOffers } from "../hooks/useJobOffers";
import { JobCard } from "../components/jobs/JobCard";
import { useLanguage } from "../i18n/LanguageContext";

export default function JobsPage() {
  const apply = useApply();
  const { t } = useLanguage();
  const { data, isLoading, isError } = useMatchingJobOffers();

  if (isLoading) return <p>{t.jobsLoading}</p>;
  if (isError) return <p>{t.jobsError}</p>;
  if (!data?.length)
    return (
      <p className="text-center text-gray-600">
        {t.jobsEmpty}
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
