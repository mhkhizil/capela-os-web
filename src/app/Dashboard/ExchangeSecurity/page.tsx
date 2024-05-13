import { sampleTableData } from "@/app/constant/sample";
import ExchangeSecurityTable from "./exchangeSecurityTable";
import CapellaButton from "@/app/component/theme/Capella-Button";
import Link from "next/link";

const ExchangeSecurity = () => {
  return (
    <div className="flex w-full min-h-screen flex-col  pt-[48px] pl-[50px] pr-[50px]">
      <div className="flex w-full items-start flex-row">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[64px] items-center">
          EXCHANGE SECURITY
        </div>
        <div className="flex w-full justify-end">
          <Link href={"/Dashboard/SecurityInput"}>
            <CapellaButton className="w-[180px] h-[48px] border-[2px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] ">
              Create New
            </CapellaButton>
          </Link>
        </div>
      </div>

      <div className="flex w-full flex-col">
        <ExchangeSecurityTable isLoading={false} tableData={sampleTableData} />
      </div>
      <div className="flex w-full mt-[64px] justify-end">
        <CapellaButton className="w-[180px] h-[48px] border-[2px] border-[#363E49] bg-transparent bg-[#363E49] mr-[20px] ">
          Cancel
        </CapellaButton>
        <CapellaButton className="w-[180px] h-[48px] border-[2px]  border-[#363E49] bg-transparent bg-[#363E49]  mr-[180px]">
          Back
        </CapellaButton>
        <CapellaButton className="w-[180px] h-[48px] border-[2px]  border-[#363E49] bg-transparent bg-[#363E49] mr-[48px]">
          Finish
        </CapellaButton>
      </div>
    </div>
  );
};

export default ExchangeSecurity;
