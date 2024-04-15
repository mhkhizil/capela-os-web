import { sampleTableData } from "@/app/constant/sample";
import ExchangeSecurityTable from "./exchangeSecurityTable";
import CapellaButton from "@/app/component/theme/Capella-Button";

const ExchangeSecurity = () => {
  return (
    <div className="flex w-full min-h-screen flex-col  pt-[48px] pl-[50px] pr-[50px]">
      <span className="font-[400] text-[14px] text-[#FFFFFF] mb-[64px]">
        EXCHANGE SECURITY
      </span>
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
