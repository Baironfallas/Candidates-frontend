import type { JobOffer } from "../../types/jobOffer";
import { useLanguage } from "../../i18n/LanguageContext";

type JobCardProps = {
  offer: JobOffer;
  onApply: () => void;
  isApplying?: boolean;
};

export function JobCard({ offer, onApply, isApplying }: JobCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 max-w-sm w-full flex flex-col gap-4 hover:shadow-lg transition duration-300">
      <div className="space-y-2 text-gray-800">
        <h2 className="text-xl font-semibold text-gray-900">
          {offer.companyName}
        </h2>
        <p>
          <span className="font-bold">{t.positionLabel}:</span>{" "}
          <span className="text-gray-700">{offer.position}</span>
        </p>
        <p>
          <span className="font-bold">{t.descriptionLabel}:</span>{" "}
          <span className="text-gray-700">{offer.description}</span>
        </p>
      </div>

      {offer.skills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-gray-800">{t.skillsLabel}:</span>
          {offer.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full text-sm font-medium border border-pink-500 text-pink-600 bg-pink-50"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-end mt-auto">
        <button
          onClick={onApply}
          disabled={isApplying}
          className="px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-lg shadow hover:opacity-90 transition text-sm font-semibold disabled:opacity-50"
        >
          {isApplying ? t.applying : t.apply}
        </button>
      </div>
    </div>
  );
}
