import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<any>();
export const exchangeSecurityColumnDef = [
  columnHelper.accessor("logo", {
    cell: (info) => <span className="font-sans text-[18px]">{"Logo"}</span>,
    header: () => <span className="text-[16px]">Logo</span>,
  }),
  columnHelper.accessor("code", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">Code</span>,
  }),
  columnHelper.accessor("name", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">Name</span>,
  }),
  columnHelper.accessor("fsid", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">FSID</span>,
  }),
  columnHelper.accessor("accountCode", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">Account Code</span>,
  }),
  columnHelper.accessor("unit", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">Unit</span>,
  }),
  columnHelper.accessor("subunit", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">Subunit</span>,
  }),
  columnHelper.accessor("acom", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">ACOM</span>,
  }),
  columnHelper.accessor("status", {
    cell: (info) => (
      <span className="font-sans text-[18px]">{info.getValue()}</span>
    ),
    header: () => <span className="font-sans text-[16px]">STATUS</span>,
  }),
];
