import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangePairColumnDef = [
  columnHelper.accessor("logo", {
    cell: (info) => (<div> <Image className="w-[30px] h-[30px] object-cover rounded-full" src={info.getValue() ? info.getValue():""} alt="" width={20} height={20}/> </div>),
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("pair", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Pair</span>,
  }),
  columnHelper.accessor("reg_control", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Regulatory Control</span>,
  }),
  columnHelper.accessor("reg_rate", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Regulatory Rate</span>,
  }),
  columnHelper.accessor("ref_rate", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Ref. Rate</span>,
  }),
  columnHelper.accessor("ref1", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Reference 1</span>,
  }),
  columnHelper.accessor("ref2", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Reference 2</span>,
  }),
  columnHelper.accessor("ref3", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Reference 3</span>,
  }),
  columnHelper.accessor("ACOM", {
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
