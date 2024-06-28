import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangeListColumnDef = [

  columnHelper.accessor("base_security.icon", {
    cell: (info) => (
      <div className="relative flex shrink-0 w-[150px] h-[80px] items-center">
        {" "}
        <Image
          className="w-[50px] h-[50px] object-cover rounded-full"
          src={
            info.row.original.exchange_pair.base_security?.icon
              ?  info.row.original.exchange_pair.base_security?.icon
              : ""
          }
          alt=""
          width={20}
          height={20}
        ></Image>
        <Image
          className="w-[30px] h-[30px] object-cover rounded-full absolute right-[100px]  top-[35px] bottom-1"
          src={
            info.row.original.exchange_pair.quote_security?.icon
              ?  info.row.original.exchange_pair.quote_security?.icon
              : ""
          }
          alt=""
          width={20}
          height={20}
        />
      </div>
    ),
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("pair", {
    cell: (info) => (
      
      <span className="text-[14px] font-[400]">{info.row.original?.exchange_pair?.base_security?.asset_code+"/"+info.row.original?.exchange_pair?.quote_security?.asset_code}</span>
    ),
    header: () => <span className="text-[14px] font-[400]">Pair</span>,
  }),
  columnHelper.accessor("accounts", {
    cell: (info) => (
     <div className=" flex-1 items-center justify-center">
       <p className="text-[14px] font-[400]">{info.row.original?.base_account?.account_number_display?info.row.original.base_account?.account_number_display:'0000 0000 0000 0000'}</p>
       <p className="text-[14px] font-[400]">{info.row.original?.quote_account?.account_number_display?info.row.original.quote_account?.account_number_display:'0000 0000 0000 0000'}</p>
     </div>
 
    ),
    header: () => (
      <span className="text-[14px] font-[400]">Accounts</span>
    ),
  }),
  // columnHelper.accessor("reg_rate", {
  //   cell: (info) => (
  //     // <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //     <p></p>
  //   ),
  //   header: () => (
  //     <span className="text-[14px] font-[400]">Lot 1 Volume</span>
  //   ),
  // }),
  // columnHelper.accessor("ref_rate", {
  //   cell: (info) => (
  //     <span className="text-[14px] font-[400]">{info.getValue()}</span>
  //   ),
  //   header: () => <span className="text-[14px] font-[400]">Lot2 Increment</span>,
  // }),
  columnHelper.accessor("ref1", {
    cell: (info) => (
      <div className=" flex-1 items-center justify-center">
      <p className="text-[14px] font-[400] ">{info.row.original?.abom_margin?info.row.original?.abom_margin:'0.00'}</p>
      <p className="text-[14px] font-[400]">{info.row.original?.asom_margin?info.row.original?.asom_margin:'0.00'}</p>
    </div>
    ),
    header: () => <span className="text-[14px] font-[400]">ABOM ASOM</span>,
  }),


  
 
];
