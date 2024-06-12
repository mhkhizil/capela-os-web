"use client";
import TableFrame from "@/app/component/TableFrame/tableFrame";
import React from "react";
import { exchangeSecurityColumnDef } from "./exchangeSecurityColDef";
import { ColumnDef } from "@tanstack/react-table";

const ExchangeSecurityTable = ({
  tableData,
  isLoading,
}: {
  tableData: any;
  isLoading: boolean;
}) => {
  const columnDef: ColumnDef<any, any>[] = exchangeSecurityColumnDef;
  return (
    <div className="flex w-full flex-col font-[400]">
      <TableFrame
        rowLink="/Dashboard/SecurityInput"
        columnDefinition={columnDef}
        tableData={tableData}
        tableDataCellClassName=" py-4 text-[14px] px-[10px] font-[400] "
        tableElementClassName="w-full table-auto text-white text-left font-[400]"
        tableHeadClassName=" w-full  text-[14px] font-[400]  border-dotted border-b-[1px] py-[16px] "
        tableRowClassName="text-left text-[14px] font-[400] hover:bg-white hover:text-[#212123] hover:cursor-pointer  rounded-[4px] "
        keyword='id'
      />
    </div>
  );
};

export default ExchangeSecurityTable;
