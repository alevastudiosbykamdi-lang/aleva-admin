import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";



interface DataTableProps<TData> {
  columns: {
    header: string;
    cell: (row: TData) => React.ReactNode;
  }[];
  data: TData[];
  onRowClick?: (row: TData) => void;
  emptyMessage?: string;
}

export function DataTable<TData>({
  columns,
  data,
  onRowClick,
  emptyMessage = "No results.",
}: DataTableProps<TData>) {
  return (
    <div className="overflow-hidden border border-[#dcd1c2] bg-white/30">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-[#dcd1c2] bg-[#eee4d7]/65 hover:bg-[#eee4d7]/65">
            {columns.map((column, index) => (
              <TableHead
                key={index}
                className="h-auto px-6 py-3.5 text-left"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#887a6d]">
                  {column.header}
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-[#e5dacd]">
          {data.length ? (
            data.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-[#e5dacd] transition-colors hover:bg-white/50 ${
                  onRowClick ? "cursor-pointer" : ""
                }`}
              >
                {columns.map((column, columnIndex) => (
                  <TableCell
                    key={columnIndex}
                    className="px-6 py-4 text-[12px] text-[#2c2825]"
                  >
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length}
                className="py-16 text-center text-xs text-[#887a6d]"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
