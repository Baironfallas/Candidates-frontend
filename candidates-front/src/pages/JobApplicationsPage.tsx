import { useMemo } from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { useMyApplications, useWithdraw } from "../hooks/useJobOffers";
import type { JobOffer } from "../types/jobOffer";
import { useLanguage } from "../i18n/LanguageContext";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { ClipboardIcon } from "../components/ui/Icons";
import { PageHeader } from "../components/ui/PageHeader";
import { SkillChip } from "../components/ui/SkillChip";
import { Skeleton } from "../components/ui/Skeleton";
import { buttonClass } from "../components/ui/styles";

export default function JobApplicationsPage() {
  const { data, isLoading, isError } = useMyApplications();
  const { mutate: withdraw, isPending: isWithdrawing } = useWithdraw();
  const { t } = useLanguage();

  const columns: ColumnDef<JobOffer>[] = useMemo(
    () => [
      {
        header: t.positionLabel,
        accessorKey: "position",
        cell: ({ row }): ReactNode => (
          <div>
            <p className="font-semibold">{row.original.position}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{row.original.companyName}</p>
          </div>
        ),
      },
      {
        header: t.descriptionLabel,
        accessorKey: "description",
        cell: (info): ReactNode => (
          <p className="line-clamp-2 max-w-md text-slate-600 dark:text-slate-300">
            {String(info.getValue())}
          </p>
        ),
      },
      {
        header: t.skillsLabel,
        accessorKey: "skills",
        cell: (info): ReactNode => (
          <div className="flex flex-wrap gap-1.5">
            {(info.getValue() as string[]).map((skill) => (
              <SkillChip key={skill} name={skill} />
            ))}
          </div>
        ),
      },
      {
        header: "",
        id: "actions",
        cell: ({ row }): ReactNode => (
          <Button
            variant="danger"
            onClick={() => withdraw(row.original.jobOfferId)}
            disabled={isWithdrawing}
          >
            {t.withdraw}
          </Button>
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

  return (
    <>
      <PageHeader title={t.applicationsTitle} subtitle={t.applicationsSubtitle} />

      {isLoading && <Skeleton className="h-64 rounded-2xl" />}

      {isError && <p className="text-red-600 dark:text-red-400">{t.applicationsError}</p>}

      {data?.length === 0 && (
        <EmptyState
          icon={<ClipboardIcon />}
          message={t.applicationsEmpty}
          action={
            <Link to="/app/jobs" className={buttonClass("primary")}>
              {t.browseJobs}
            </Link>
          }
        />
      )}

      {!!data?.length && (
        <ul className="space-y-3 md:hidden">
          {data.map((offer) => (
            <li key={offer.jobOfferId}>
              <Card className="p-4">
                <p className="font-semibold">{offer.position}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{offer.companyName}</p>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
                  {offer.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {offer.skills.map((skill) => (
                    <SkillChip key={skill} name={skill} />
                  ))}
                </div>
                <Button
                  variant="danger"
                  className="mt-4 w-full"
                  onClick={() => withdraw(offer.jobOfferId)}
                  disabled={isWithdrawing}
                >
                  {t.withdraw}
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {!!data?.length && (
        <Card className="hidden overflow-x-auto md:block">
          <table className="min-w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-5 py-3 font-semibold">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-5 py-4 align-top">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
