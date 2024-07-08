import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangeRateUpdateColumnDef = [
  columnHelper.accessor("logo", {
    cell: (info) => (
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
    ),
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("pair", {
    cell: (info) => (
      <div className="flex flex-col text-[14px] font-[400]">
        <div>{`${info.row.original?.base_security?.asset_code}/${info.row.original?.quote_security?.asset_code}`}</div>
        <div>{info.row.original?.base_security?.asset_name}</div>
      </div>
    ),
    header: () => <span className="text-[14px] font-[400]">Pair</span>,
  }),
  // columnHelper.accessor("reference", {
  //   cell: (info) => (
  //     <div className="flex flex-col text-[14px] font-[400]">
  //       <div>0.00</div>
  //       <div>CBM</div>
  //     </div>
  //   ),
  //   header: () => <span className="text-[14px] font-[400]">Reference</span>,
  // }),
  columnHelper.accessor("bidding", {
    cell: (info) => (
      <div className="text-[14px] text-white font-[400] flex flex-col w-[150px] h-[64px] text-right bg-[#363E49] rounded-[8px] items-end justify-center py-[16px] pr-[8px]">
        {
          info.row.original?.trade_data?.order_books?.bid_order
            ?.exchange_rate_display
        }
        <br />
        {
          info.row.original?.trade_data?.order_books?.bid_order
            ?.quantity_display
        }
      </div>
    ),
    header: () => <div className="text-[14px]  font-[400]">Bidding</div>,
  }),
  columnHelper.accessor("asking", {
    cell: (info) => (
      <div className="text-[14px] text-white font-[400] flex flex-col w-[150px] h-[64px] text-right bg-[#363E49] rounded-[8px] items-end justify-center py-[16px] pr-[8px]">
        {
          info.row.original?.trade_data?.order_books?.ask_order
            ?.exchange_rate_display
        }
        <br />
        {
          info.row.original?.trade_data?.order_books?.ask_order
            ?.quantity_display
        }
      </div>
    ),
    header: () => <div className="text-[14px]  font-[400]">Asking</div>,
  }),
];
