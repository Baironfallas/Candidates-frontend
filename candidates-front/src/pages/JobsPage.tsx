import { Link } from "@tanstack/react-router";
import { useApply, useMatchingJobOffers, useMyApplications } from "../hooks/useJobOffers";
import { useMySkills } from "../hooks/useSkills";
import { JobCard } from "../components/jobs/JobCard";
import { EmptyState } from "../components/ui/EmptyState";
import { BriefcaseIcon } from "../components/ui/Icons";
import { PageHeader } from "../components/ui/PageHeader";
import { Skeleton } from "../components/ui/Skeleton";
import { buttonClass } from "../components/ui/styles";
import { useLanguage } from "../i18n/LanguageContext";

export default function JobsPage() {
  const apply = useApply();
  const { t } = useLanguage();
  const { data, isLoading, isError } = useMatchingJobOffers();
  const { data: applications = [] } = useMyApplications();
  const { data: skills = [] } = useMySkills();

  const appliedIds = new Set(applications.map((offer) => offer.jobOfferId));
  const mySkills = new Set(skills.map((skill) => skill.name));

  return (
    <>
      <PageHeader title={t.jobsTitle} subtitle={t.jobsSubtitle} />

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-56 rounded-2xl" />
          ))}
        </div>
      )}

      {isError && <p className="text-red-600 dark:text-red-400">{t.jobsError}</p>}

      {data?.length === 0 && (
        <EmptyState
          icon={<BriefcaseIcon />}
          message={t.jobsEmpty}
          action={
            <Link to="/app/profile" className={buttonClass("primary")}>
              {t.goToProfile}
            </Link>
          }
        />
      )}

      {!!data?.length && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((job) => (
            <JobCard
              key={job.jobOfferId}
              offer={job}
              mySkills={mySkills}
              isApplied={appliedIds.has(job.jobOfferId)}
              isApplying={apply.isPending && apply.variables === job.jobOfferId}
              onApply={() => apply.mutate(job.jobOfferId)}
            />
          ))}
        </div>
      )}
    </>
  );
}
