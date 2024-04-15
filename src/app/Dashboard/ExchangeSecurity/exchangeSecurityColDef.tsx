import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<any>();
export const exchangeSecurityColumnDef = [
  columnHelper.accessor("logo", {
    cell: (info) => <span className="text-[14px] font-[400]">{"Logo"}</span>,
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("code", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Code</span>,
  }),
  columnHelper.accessor("name", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Name</span>,
  }),
  columnHelper.accessor("fsid", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">FSID</span>,
  }),
  columnHelper.accessor("accountCode", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Account Code</span>,
  }),
  columnHelper.accessor("unit", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Unit</span>,
  }),
  columnHelper.accessor("subunit", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Subunit</span>,
  }),
  columnHelper.accessor("acom", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">ACOM</span>,
  }),
  columnHelper.accessor("status", {
    cell: (info) => (
      <span className="text-[14px] font-[400] text-right">
        {info.getValue()}
      </span>
    ),
    header: () => (
      <span className="text-[14px] font-[400] ">STATUS</span>
    ),
  }),
];
