"use client";

import CapellaSelect, {
  SelectOption,
} from "@/app/component/CapellaSelect/CapellaSelect";
import CapellaButton from "@/app/component/theme/Capella-Button";
import { createExchangeRateSchema } from "@/app/core/data/dto/orderBookDto";

import {
  useCreateExchangeRate,
  useGetBidAndAskList,
} from "@/app/hooks/orderBookHooks";
import repeat from "@/app/util/repeat";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const RateUpdateForm = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
    setFocus,
    setValue,
  } = useForm<createExchangeRateSchema>();
  const [selectedSide, setSelectedSide] = useState<any>();

  const bidAskData = useGetBidAndAskList(parseInt(params.id));

  const updateExchangeRate = useCreateExchangeRate();

  const onSubmit = handleSubmit(async (credentials) => {
    credentials.exchange_pair_id=parseInt(params.id)
    updateExchangeRate.mutate(credentials);
  });
  const sideOptions: SelectOption[] = [
    {
      label: "Buy",
      value: "bid",
    },
    {
      label: "Sell",
      value: "ask",
    },
  ];

  const onSideSelect = (selectedValue: string) => {
    if (selectedValue === "bid" || selectedValue === "ask") {
      setValue("side", selectedValue);
      if (selectedValue === "bid") {
        setSelectedSide({ label: "Buy", value: "bid" });
      } else {
        setSelectedSide({ label: "Sell", value: "ask" });
      }
    }
  };

  const spreadDifferenceToFloat = (result: number) => {
    return;
  };

  if (!bidAskData?.data) {
    return <></>;
  }

  return (
    <form className=" flex  flex-shrink-0" onSubmit={onSubmit}>
      <div className="flex w-1/2 flex-col px-[60px] pt-[48px] flex-shrink-0 ">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[112px] items-center">
          EXCHANGE RATE
        </div>

        {/* Ask data */}
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[32px]">
          <div className="flex  flex-col gap-y-[16px] w-full ">
            {repeat(9)?.map((index, i) => (
              <div className="flex w-full items-center" key={index + i}>
                <div className="flex w-full flex-cols-6 mr-[285px] flex-shrink-0">
                  <div className="mr-[25px] flex-shrink-0">{9 - i}</div>
                  <div className="mr-[15px] w-[20%] flex-shrink-0 flex justify-center">
                    {bidAskData?.data?.askList?.[8 - i]
                      ? bidAskData?.data?.askList?.[8 - i]?.date
                      : "--"}
                  </div>
                  <div className="mr-[35px] w-[10%] flex-shrink-0 flex justify-center">
                    {bidAskData?.data?.askList?.[8 - i]
                      ? bidAskData?.data?.askList?.[8 - i]?.document_no
                      : "--"}
                  </div>

                  <div className="flex-shrink-0 w-[10%] flex justify-center">
                    {bidAskData?.data?.askList?.[8 - i]
                      ? bidAskData?.data?.askList?.[8 - i]?.from_source_display
                      : "--"}
                  </div>
                  <div className=""></div>
                  <div className="flex w-full justify-end flex-grow">
                    <div className="mr-[63px] flex justify-end w-[15%]">
                      {bidAskData?.data?.askList?.[8 - i]
                        ? bidAskData?.data?.askList?.[8 - i]
                            ?.available_quantity_display
                        : "--"}
                    </div>
                    <div className="flex justify-end w-[10%]">
                      {bidAskData?.data?.askList?.[8 - i]
                        ? bidAskData?.data?.askList?.[8 - i]
                            ?.listed_rate_display
                        : "--"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full text-white font-[400] text-[14px]">
          <div className="flex w-[40%] font-[400] text-[14px] text-[#FFFFFF]  items-center">
            USDT/MMK
          </div>
          <div className="flex w-full justify-end border-t-[1px] border-b-[1px] border-spacing-1 border-dotted py-[16px]">
            <div className="mr-[80px]">Spread</div>
            <div className="mr-[63px]">0.00%</div>

            {!bidAskData?.isLoading && (
              <div className="w-[9%] flex justify-end flex-shrink">
                {(
                  parseFloat(
                    bidAskData?.data?.askList?.[0]?.listed_rate_display
                      ? bidAskData?.data?.askList?.[0]?.listed_rate_display.replace(
                          ",",
                          ""
                        )
                      : "0"
                  ) -
                  parseFloat(
                    bidAskData?.data?.bidList?.[0]?.listed_rate_display
                      ? bidAskData?.data?.bidList?.[0]?.listed_rate_display.replace(
                          ",",
                          ""
                        )
                      : "0"
                  )
                ).toFixed(2)}
              </div>
            )}
          </div>
        </div>

        {/* bid data */}
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mt-[32px]">
          <div className="flex  flex-col gap-y-[16px] w-full ">
            {repeat(9)?.map((index, i) => (
              <div className="flex w-full items-center" key={i}>
                <div className="flex w-full flex-cols-6 mr-[285px] flex-shrink-0">
                  <div className="mr-[25px] flex-shrink-0">{i + 1}</div>
                  <div className="mr-[15px] w-[20%] flex-shrink-0 flex justify-center">
                    {bidAskData?.data?.bidList?.[i]
                      ? bidAskData?.data?.bidList?.[i]?.date
                      : "--"}
                  </div>
                  <div className="mr-[35px] w-[10%] flex-shrink-0 flex justify-center">
                    {bidAskData?.data?.bidList?.[i]
                      ? bidAskData?.data?.bidList?.[i]?.document_no
                      : "--"}
                  </div>

                  <div className="flex-shrink-0 w-[10%] flex justify-center">
                    {bidAskData?.data?.bidList?.[i]
                      ? bidAskData?.data?.bidList?.[i]?.from_source_display
                      : "--"}
                  </div>
                  <div className=""></div>
                  <div className="flex w-full justify-end flex-grow">
                    <div className="mr-[63px] flex justify-end w-[15%]">
                      {bidAskData?.data?.bidList?.[i]
                        ? bidAskData?.data?.bidList?.[i]
                            ?.available_quantity_display
                        : "--"}
                    </div>
                    <div className="flex justify-end w-[10%]">
                      {bidAskData?.data?.bidList?.[i]
                        ? bidAskData?.data?.bidList?.[i]?.listed_rate_display
                        : "--"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex w-1/2 flex-col pl-[60px]  pt-[128px] pr-[30px]  ">
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mb-[29px] items-center">
          My Last Update
        </div>
        <div className="flex  font-[400] text-[14px] flex-col gap-y-[16px] text-[#FFFFFF]">
          <div className="grid grid-cols-2">
            <div className="">Time</div>
            <div>00 day 00 hour 00 minute ago</div>
          </div>
          <div className="grid grid-cols-2 ">
            <div className="">Submitted</div>
            <div>0.00</div>
          </div>
          <div className="grid grid-cols-2">
            <div className="">Listed</div>
            <div>0.00</div>
          </div>
        </div>
        <div className="flex w-full font-[400] text-[14px] text-[#FFFFFF] mt-[35px] mb-[19px] items-center">
          New Update
        </div>
        <div className="flex  font-[400] text-[14px] flex-col gap-y-[16px] text-[#FFFFFF]">
          <div className="grid grid-cols-2 items-center">
            <div className="">Side</div>
            <div className="w-[300px]">
              <CapellaSelect
                onSelect={onSideSelect}
                options={sideOptions}
                value={selectedSide}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 items-center">
            <div className="">Rate</div>
            <div>
              <input
                {...register("rate", {
                  required: "rate is required",
                })}
                className="border-[1px] border-white rounded-[6px] h-[48px] w-[300px] bg-[#252930] px-[10px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 mt-[16px]">
            <div className="">Valid until</div>
            <div>traded or cancelled</div>
          </div>
        </div>
        <div className="flex w-full mt-[464px] justify-end pb-[24px] ">
          <CapellaButton
            type="button"
            onClick={() => router.back()}
            className="w-[180px]  h-[48px] border-[2px] text-[14px] border-[#363E49] bg-transparent bg-[#363E49] mr-[98px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
          >
            Cancel
          </CapellaButton>
          <CapellaButton
            type="submit"
            className="w-[180px]  h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49]  mr-[12px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
          >
            Submit
          </CapellaButton>
          <CapellaButton
            onClick={() => router.back()}
            type="button"
            className="w-[180px]  h-[48px] border-[2px] text-[14px]  border-[#363E49] bg-transparent bg-[#363E49] mr-[3px] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
          >
            List
          </CapellaButton>
        </div>
      </div>
    </form>
  );
};

export default RateUpdateForm;
