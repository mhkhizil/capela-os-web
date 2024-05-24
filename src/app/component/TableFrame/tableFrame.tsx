"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import clsx from "clsx";
import Link from "next/link";

const TableFrame = ({
  tableData,
  columnDefinition,
  isLoading = false,
  tableElementClassName = "",
  tableHeadClassName = "",
  tableRowClassName = "",
  tableDataCellClassName = "",
}: {
  tableData: any;
  columnDefinition: ColumnDef<any, any>[];
  isLoading?: boolean;
  tableElementClassName?: string;
  tableHeadClassName?: string;
  tableRowClassName?: string;
  tableDataCellClassName?: string;
}) => {
  const table = useReactTable({
    data: Array.isArray(tableData) ? tableData : [tableData] ?? [],
    columns: columnDefinition,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="flex w-full overflow-x-auto custom-scrollbar">
      <table className={tableElementClassName}>
        <thead className={tableHeadClassName}>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="text-left">
              {headerGroup.headers.map((header) => (
                <th key={header.id} scope="col" className="py-[16px] px-[10px]">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="pt-[16px]">
          <tr className="flex w-full h-[16px] "></tr>
          {tableData &&
            !isLoading &&
            table?.getRowModel()?.rows?.map((row) => (
              <tr key={row.id} className={tableRowClassName}>
                {row?.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={clsx(`${tableDataCellClassName}`, {
                      "rounded-bl-[4px] rounded-tl-[4px]":
                        cell.id.includes("icon"),
                      "rounded-br-[4px] rounded-tr-[4px]":
                        cell.id.includes("status"),
                    })}
                  >
                    <Link
                      key={row.id}
                      href={`/Dashboard/SecurityInput`}
                      className="flex w-full flex-col"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </Link>
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
      {isLoading && (
        <>
          <span>Loading...</span>
        </>
      )}
    </div>
  );
};

export default TableFrame;
