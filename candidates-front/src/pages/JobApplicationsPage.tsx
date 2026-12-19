import { useMyApplications, useWithdraw } from "../hooks/useJobOffers";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { useMemo } from "react";
import type { ReactNode } from "react";
import type { JobOffer } from "../types/jobOffer";
import { useLanguage } from "../i18n/LanguageContext";

export default function JobApplicationsPage() {
  const { data, isLoading, isError } = useMyApplications();
  const { mutate: withdraw, isPending: isWithdrawing } = useWithdraw();
  const { t } = useLanguage();

  const columns: ColumnDef<JobOffer>[] = useMemo(
    () => [
      {
        header: t.companyColumn,
        accessorKey: "companyName",
        cell: (info): ReactNode => (
          <span className="font-bold text-pink-600 uppercase">
            {String(info.getValue())}
          </span>
        ),
      },
      {
        header: t.positionLabel,
        accessorKey: "position",
      },
      {
        header: t.descriptionLabel,
        accessorKey: "description",
      },
      {
        header: t.skillsLabel,
        accessorKey: "skills",
        cell: (info): ReactNode => {
          const skills = info.getValue() as string[];
          return (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 text-xs border border-pink-500 text-pink-600 rounded-full bg-pink-50"
                >
                  {skill}
                </span>
              ))}
            </div>
          );
        },
      },
      {
        header: "",
        id: "actions",
        cell: ({ row }): ReactNode => (
          <button
            onClick={() => withdraw(row.original.jobOfferId)}
            disabled={isWithdrawing}
            className="text-sm text-red-600 border border-red-500 px-3 py-1 rounded-lg hover:bg-red-50 transition disabled:opacity-50"
          >
            {t.withdraw}
          </button>
        ),
      },
    ],
    [withdraw, isWithdrawing, t]
  );

  const table = useReactTable({
    data: data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading)
    return <p className="text-center">{t.applicationsLoading}</p>;
  if (isError)
    return (
      <p className="text-center text-red-500">{t.applicationsError}</p>
    );
  if (!data?.length)
    return (
      <p className="text-center text-gray-600">
        {t.applicationsEmpty}
      </p>
    );

  return (
    <div className="p-6 overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead className="bg-gradient-to-r from-orange-500 to-pink-600 text-white">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-2 text-left text-sm font-semibold"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-100">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-2 border-t">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
