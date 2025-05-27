import { useUserFromToken } from "../profile/useUserFromToken";
import { useUserJobOffers } from "../../hooks/useUserJobOffers";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { useMemo } from "react";
import type { ReactNode } from "react";

interface JobOfferTableRow {
  jobOfferId: number;
  position: string;
  description: string;
  companyName: string;
  abilities: string[];
}

export default function JobApplicationsPage() {
  const user = useUserFromToken();
  const { data, isLoading, isError } = useUserJobOffers(user?.userId ?? 0);

  const columns: ColumnDef<JobOfferTableRow>[] = useMemo(
    () => [
      {
        header: "Empresa",
        accessorKey: "companyName",
        cell: (info): ReactNode => (
          <span className="font-bold text-pink-600 uppercase">
            {String(info.getValue())}
          </span>
        ),
      },
      {
        header: "Puesto",
        accessorKey: "position",
      },
      {
        header: "Descripción",
        accessorKey: "description",
      },
      {
        header: "Habilidades",
        accessorKey: "abilities",
        cell: (info): ReactNode => {
          const skills = info.getValue() as string[];
          return (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs border border-pink-500 text-pink-600 rounded-full bg-pink-50"
                >
                  {skill}
                </span>
              ))}
            </div>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!user) return <p className="text-center text-red-500">No autorizado</p>;
  if (isLoading)
    return <p className="text-center">Cargando postulaciones...</p>;
  if (isError)
    return (
      <p className="text-center text-red-500">Error al cargar postulaciones</p>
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
