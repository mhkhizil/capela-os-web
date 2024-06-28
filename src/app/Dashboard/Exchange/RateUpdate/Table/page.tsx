"use client";


import CapellaButton from "@/app/component/theme/Capella-Button";
import Link from "next/link";
import { useGetAllAssets } from "@/app/hooks/assetHooks";



import { sampleRateUpdateTableData } from "@/app/constant/sample";
import ExchangeRateUpdateTable from "./exchangeRateUpdateTable";
import { useGetAllExchangeRateUpdateList } from "@/app/hooks/exchangePairHooks";


const ExchangeRateUpdate = () => {
  const exchangeSecurityList = useGetAllExchangeRateUpdateList();
  
  // console.log(exchangeSecurityList.data);

  if(!exchangeSecurityList?.data){
    return (<></>)
  }

  return (
    <div className="flex w-full  flex-col pt-[40px] pl-[50px] pb-[24px] pr-[50px] h-[calc(100vh-98px)] overflow-y-auto custom-scrollbar">
      <div className="flex w-full items-start flex-row">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[64px] items-center">
          EXCHANGE/RATE/UPDATE
        </div>
        {/* <div className="flex w-full justify-end">
          <Link href={"/Dashboard/SecurityInput"}>
            <CapellaButton className="w-[180px] h-[48px] text-[14px] border-[2px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] hover:bg-[#363E49]">
              Create New
            </CapellaButton>
          </Link>
        </div> */}
      </div>

      <div className="flex w-full flex-col ">
        <ExchangeRateUpdateTable
          isLoading={exchangeSecurityList.isLoading}
          // tableData={exchangeSecurityList.data}
          tableData={exchangeSecurityList.data}
        />
      </div>
      {/* <div className="flex w-full mt-[64px] justify-end">
        <CapellaButton
          onClick={() => {
            router.push('/Dashboard');
          }}
          className="w-[180px] h-[48px] border-[2px] text-[14px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
        >
          Cancel
        </CapellaButton>
        <CapellaButton
          onClick={() => {
            router.push('/Dashboard');
          }}
          className="w-[180px] h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49]  mr-[180px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
        >
          Back
        </CapellaButton>
        <CapellaButton
          onClick={() => {
            // router.push('/Dashboard');
          }}
          className="w-[180px] h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49] mr-[48px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
        >
          Finish
        </CapellaButton>
      </div> */}
    </div>
  );
};

export default ExchangeRateUpdate;
