import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangePairColumnDef = [
  columnHelper.accessor("base_security.icon", {
    cell: (info) => {
      // console.log(info?.row.original);

      return (
        // <div className="relative inline-block">
        //   {" "}
        //   <Image
        //     className="w-[50px] h-[50px] object-cover rounded-full"
        //     src={
        //       info.row.original.base_security.icon
        //         ? info.row.original.base_security.icon
        //         : ""
        //     }
        //     alt=""
        //     width={20}
        //     height={20}
        //   />
        //   <Image
        //     className="w-[30px] h-[30px] object-cover rounded-full absolute right-[84px]    top-6"
        //     src={
        //       info.row.original.quote_security.icon
        //         ? info.row.original.quote_security.icon
        //         : ""
        //     }
        //     alt=""
        //     width={20}
        //     height={20}
        //   />
        // </div>
        <div className="relative flex shrink-0 w-[150px] h-[80px] items-center">
        {" "}
        <Image
          className="w-[50px] h-[50px] object-cover rounded-full"
          src={
            info.row.original?.base_security?.icon
              ? info.row.original?.base_security?.icon
              : ""
          }
          alt=""
          width={20}
          height={20}
        ></Image>
        <Image
          className="w-[30px] h-[30px] object-cover rounded-full absolute right-[100px]  top-[35px] bottom-1"
          src={
            info.row.original?.quote_security?.icon
              ? info.row.original?.quote_security?.icon
              : ""
          }
          alt=""
          width={20}
          height={20}
        />
      </div>
      );
    },
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("pair", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.row.original?.base_security?.asset_code+"/"+info.row.original?.quote_security?.asset_code}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Pair</span>,
  }),
  // columnHelper.accessor("reg_control", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => (
  //     <span className="text-[14px] font-[400]">Regulatory Control</span>
  //   ),
  // }),
  // columnHelper.accessor("reg_rate", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => (
  //     <span className="text-[14px] font-[400]">Regulatory Rate</span>
  //   ),
  // }),
  // columnHelper.accessor("ref_rate", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => <span className="text-[14px] font-[400]">Ref. Rate</span>,
  // }),
  // columnHelper.accessor("ref1", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => <span className="text-[14px] font-[400]">Reference 1</span>,
  // }),
  // columnHelper.accessor("ref2", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => <span className="text-[14px] font-[400]">Reference 2</span>,
  // }),
  // columnHelper.accessor("ref3", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => <span className="text-[14px] font-[400]">Reference 3</span>,
  // }),
  columnHelper.accessor("acom_margin", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()?info.getValue():"0.00"}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">ACOM</span>,
  }),
  columnHelper.accessor("status", {
    cell: (info) => (
      <span className="text-[14px] font-[400] text-right">
        {info.getValue() ? info.getValue():""}
      </span>
    ),
    header: () => <span className="text-[14px] font-[400] ">STATUS</span>,
  }),
];
