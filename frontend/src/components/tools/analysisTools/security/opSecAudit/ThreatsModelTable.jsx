import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ThreatEditionDialog } from "./ThreatEditionDialog";
import { NewThreatDialog } from "./NewThreatDialog";

export function ThreatsModelTable({
  data,
  editMode,
  onAddThreat,
  onChangeThreat,
  onDeleteThreat,
}) {
  const columns = [
    {
      accessorKey: "index",
      header: "",
      cell: ({ row }) => (
        <div className="bg-neutral-900 rounded-sm text-neutral-50 text-center flex items-center justify-center size-6">
          {row.getValue("index")}
        </div>
      ),
    },
    {
      accessorKey: "vulnerability",
      header: "Vulnérabilité",
    },
    {
      accessorKey: "threats",
      header: "Menaces",
    },
    {
      accessorKey: "countermeasures",
      header: "Contre-mesures",
    },
    {
      id: "actions",
      header: () => <NewThreatDialog onSave={onAddThreat} />,
      cell: ({ row }) => {
        const threat = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 p-0">
                <span className="sr-only">Ouvrir le menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <ThreatEditionDialog
                threatData={threat}
                onSave={onChangeThreat}
              />
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => onDeleteThreat(threat.id)}
              >
                Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  // hide actions column if view mode
  !editMode && columns.pop();

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-md border w-full">
      <Table className="table-auto w-full">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="bg-muted/50">
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="whitespace-normal break-words align-top"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                Aucun risque renseigné.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
