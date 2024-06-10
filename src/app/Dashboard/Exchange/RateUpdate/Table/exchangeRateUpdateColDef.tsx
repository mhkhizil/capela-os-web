import { createColumnHelper } from "@tanstack/react-table";
import Image from "next/image";

const columnHelper = createColumnHelper<any>();
export const exchangeRateUpdateColumnDef = [
  columnHelper.accessor("logo", {
    cell: (info) => (
      <div>
        {" "}
        <Image
          className="w-[30px] h-[30px] object-cover rounded-full"
          src={info.getValue() ? info.getValue() : ""}
          alt=""
          width={20}
          height={20}
        />{" "}
      </div>
    ),
    header: () => <span className="text-[14px] font-[400]">Logo</span>,
  }),
  columnHelper.accessor("pair", {
    cell: (info) => (
      <div className="flex flex-col text-[14px] font-[400]">
        <div>ABC/DEFG</div>
        <div>Base Security Name</div>
      </div>
    ),
    header: () => <span className="text-[14px] font-[400]">Pair</span>,
  }),
  columnHelper.accessor("reference", {
    cell: (info) => (
      <div className="flex flex-col text-[14px] font-[400]">
        <div>0.00</div>
        <div>CBM</div>
      </div>
    ),
    header: () => <span className="text-[14px] font-[400]">Reference</span>,
  }),
  columnHelper.accessor("bidding", {
    cell: (info) => (
      <div className="text-[14px] text-white font-[400] flex flex-col w-[150px] h-[64px] text-right bg-[#363E49] rounded-[8px] items-end justify-center py-[16px] pr-[8px]">
        {0.0}
        <br />
        {"v 0.00%"}
      </div>
    ),
    header: () => (
      <div className="text-[14px]  font-[400]">
        Bidding
      </div>
    ),
  }),
  columnHelper.accessor("asking", {
    cell: (info) => (
      <div className="text-[14px] text-white font-[400] flex flex-col w-[150px] h-[64px] text-right bg-[#363E49] rounded-[8px] items-end justify-center py-[16px] pr-[8px]">
        {0.0}
        <br />
        {"v 0.00%"}
      </div>
    ),
    header: () => (
      <div className="text-[14px]  font-[400]">
        Asking
      </div>
    ),
  }),
];
