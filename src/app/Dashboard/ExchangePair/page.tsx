'use client'


import { useGetAllExchangePair } from "@/app/hooks/exchangePairHooks";
import ExchangePairTable from "./ExchangePairTable";
import { getDeviceTimeZone } from "@/app/util/getTimeZoneFromDevice";
import Link from "next/link";
import CapellaButton from "@/app/component/theme/Capella-Button";
import { useRouter } from "next/navigation";



const ExchangePair = () => {
  const timeZone=getDeviceTimeZone();
  const {data ,isLoading}= useGetAllExchangePair(timeZone);
// console.log(data);

  const router=useRouter();
  // console.log(timeZone);
  if(!data){
    return (<></>)
  }
  
  return (
    <div className="flex w-full min-h-screen flex-col py-[48px] pl-[50px] pr-[50px]">
      <div className="flex w-full items-start flex-row">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[64px] items-center">
          EXCHANGE PAIR
        </div>
        <div className="flex w-full justify-end">
          <Link href={"/Dashboard/ExchangePairInput"}>
            <CapellaButton className="w-[180px] h-[48px] text-[14px] border-[2px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] ">
              Create New
            </CapellaButton>
          </Link>
        </div>
      </div>

      <div className="flex w-full flex-col">
        <ExchangePairTable tableData={data} isLoading={isLoading}/>
      </div>
      <div className="flex w-full mt-[64px] justify-end">
        <CapellaButton onClick={()=>router.push('/Dashboard')} className="hover:bg-[#363E49]  w-[180px] h-[48px] border-[2px] text-[14px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] ">
          Cancel
        </CapellaButton>
        <CapellaButton onClick={()=>router.push('/Dashboard')} className="hover:bg-[#363E49]  w-[180px] h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49]  mr-[180px]">
          Back
        </CapellaButton>
        <CapellaButton className="hover:bg-[#363E49]  w-[180px] h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49] mr-[48px]">
          Finish
        </CapellaButton>
      </div>
    </div>
  );
};

export default ExchangePair;
