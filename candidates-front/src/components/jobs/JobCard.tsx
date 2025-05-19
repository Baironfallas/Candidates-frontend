import type { JobOffer } from "../../types/jobOffer";

export function JobCard({ offer }: { offer: JobOffer }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 max-w-xl w-full space-y-4 hover:shadow-lg transition duration-300">
      <div className="space-y-2 text-gray-800">
        <p className="text-base md:text-lg">
          <span className="font-bold">Nombre empresa:</span>{" "}
          <span className="text-gray-900 font-semibold">
            {offer.companyName}
          </span>
        </p>
        <p className="text-base md:text-lg">
          <span className="font-bold">Puesto:</span>{" "}
          <span className="text-gray-700">{offer.position}</span>
        </p>
        <p className="text-base md:text-lg">
          <span className="font-bold">Descripción:</span>{" "}
          <span className="text-gray-700">{offer.description}</span>
        </p>
      </div>

      {offer.abilities.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-base font-medium text-gray-800">
            Habilidades:
          </span>
          {offer.abilities.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-1 rounded-full text-sm font-semibold border border-pink-500 text-pink-600 bg-pink-50"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <button className="px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-lg shadow hover:opacity-90 transition text-sm font-semibold">
          Aplicar
        </button>
      </div>
    </div>
  );
}
