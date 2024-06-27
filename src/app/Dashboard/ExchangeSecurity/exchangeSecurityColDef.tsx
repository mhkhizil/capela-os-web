import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangeSecurityColumnDef = [
  columnHelper.accessor("icon", {
    cell: (info) => (<div> <Image className="w-[30px] h-[30px] object-cover rounded-full" src={info.getValue() ? info.getValue():""} alt="" width={20} height={20}/> </div>),
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("asset_code", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Code</span>,
  }),
  columnHelper.accessor("asset_name", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Name</span>,
  }),
  columnHelper.accessor("asset_number", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">FSID</span>,
  }),
  columnHelper.accessor("bureau_account_id", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Account Code</span>,
  }),
  columnHelper.accessor("unit", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Unit</span>,
  }),
  columnHelper.accessor("sub_division", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Subunit</span>,
  }),
  columnHelper.accessor("currency", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue() ? info.getValue():""}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">ACOM</span>,
  }),
  columnHelper.accessor("status", {
    cell: (info) => (
      <span className="text-[14px] font-[400] text-right">
        {info.getValue() ? info.getValue():""}
      </span>
    ),
    header: () => (
      <span className="text-[14px] font-[400] ">STATUS</span>
    ),
  }),
];
