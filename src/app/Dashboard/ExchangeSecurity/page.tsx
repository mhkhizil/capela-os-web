"use client";


import ExchangeSecurityTable from "./exchangeSecurityTable";
import CapellaButton from "@/app/component/theme/Capella-Button";
import Link from "next/link";
import { useGetAllAssets } from "@/app/hooks/assetHooks";
import { exchangeSecurity } from "@/app/core/data/dto/assetDto";

const ExchangeSecurity = () => {
  const exchangeSecurityList = useGetAllAssets();
  console.log(exchangeSecurityList.data);

  return (
    <div className="flex w-full min-h-screen flex-col py-[48px] pl-[50px] pr-[50px]">
      <div className="flex w-full items-start flex-row">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[64px] items-center">
          EXCHANGE SECURITY
        </div>
        <div className="flex w-full justify-end">
          <Link href={"/Dashboard/SecurityInput"}>
            <CapellaButton className="w-[180px] h-[48px] text-[14px] border-[2px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] hover:bg-[#363E49]">
              Create New
            </CapellaButton>
          </Link>
        </div>
      </div>

      <div className="flex w-full flex-col">
        <ExchangeSecurityTable
          isLoading={exchangeSecurityList.isLoading}
          tableData={exchangeSecurityList.data}
        />
      </div>
      <div className="flex w-full mt-[64px] justify-end">
        <CapellaButton className="w-[180px] h-[48px] border-[2px] text-[14px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]">
          Cancel
        </CapellaButton>
        <CapellaButton className="w-[180px] h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49]  mr-[180px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]">
          Back
        </CapellaButton>
        <CapellaButton className="w-[180px] h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49] mr-[48px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]">
          Finish
        </CapellaButton>
      </div>
    </div>
  );
};

export default ExchangeSecurity;
