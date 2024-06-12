import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangeListColumnDef = [
  columnHelper.accessor("base_security.icon", {
    cell: (info) => {
      console.log(info?.row.original);

      return (
        <div className="relative inline-block">
          
          {/* <Image
            className="w-[50px] h-[50px] object-cover rounded-full"
            src={
              info.row.original.base_security.icon
                ? info.row.original.base_security.icon
                : ""
            }
            alt=""
            width={20}
            height={20}
          />
          <Image
            className="w-[30px] h-[30px] object-cover rounded-full absolute right-[84px]    top-6"
            src={
              info.row.original.quote_security.icon
                ? info.row.original.quote_security.icon
                : ""
            }
            alt=""
            width={20}
            height={20}
          /> */}
        </div>
      );
    },
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("pair", {
    cell: (info) => (
      // <span className="text-[14px] font-[400]">{info.row.original.base_security.asset_code+"/"+info.row.original.quote_security.asset_code}</span>
      <p></p>
    ),
    header: () => <span className="text-[14px] font-[400]">Pair</span>,
  }),
  columnHelper.accessor("reg_control", {
    cell: (info) => (
      // <span className="text-[14px] font-[400]">{info.getValue()}</span>
      <p></p>
    ),
    header: () => (
      <span className="text-[14px] font-[400]">Accounts</span>
    ),
  }),
  columnHelper.accessor("reg_rate", {
    cell: (info) => (
      // <span className="text-[14px] font-[400]">{info.getValue()}</span>
      <p></p>
    ),
    header: () => (
      <span className="text-[14px] font-[400]">Lot 1 Volume</span>
    ),
  }),
  columnHelper.accessor("ref_rate", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Lot2 Increment</span>,
  }),
  columnHelper.accessor("ref1", {
    cell: (info) => (
      <span className="text-[14px] font-[400]">{info.getValue()}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">ABOMASOM</span>,
  }),


  
 
];
