"use client";
import ToggleButton from "@/app/component/theme/ToggleButton";
import { exchangeCreateData, exchangeUpdateData } from "@/app/core/data/dto/exchangePairDto";
import { useGetAllAssets } from "@/app/hooks/assetHooks";
import {
  useCreateExchangePair,
  useGetSingleExchangePair,
  useUpdateExchangePair,
} from "@/app/hooks/exchangePairHooks";
import { getDeviceTimeZone } from "@/app/util/getTimeZoneFromDevice";
import { useRouter } from "next/navigation";

import React, { ChangeEvent, useEffect, useState } from "react";

const ExchangePairInput = ({ params }: { params: { id: string } }) => {
  const router=useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [securityInputData, setSecurityInputData] =
    useState<exchangeCreateData>({
      base_security_id: 4,
      quote_security_id: 4,
      acom_margin: 0.00,
      sequence: 0,
    });
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setSecurityInputData({
      ...securityInputData,
      [name]: value,
    });
  };

  // const { data } = useGetSingleExchangePair(params?.id);
  const {data:assetData}=useGetAllAssets();
  // console.log(assetData);
  
  // useEffect(() => {
  //   setSecurityInputData({
  //     acom_margin: data?.acom_margin ?data?.acom_margin:0.00,
  //     sequence: data?.sequence? data?.sequence:0,
  //   });
  // }, [data]);
  // console.log(securityInputData);
  // const update = useUpdateExchangePair();

 const create=useCreateExchangePair()
 const handleCreateClick = () => {
  if (isSubmitting) return;

  setIsSubmitting(true);
  create.mutate(securityInputData, {
    onSuccess: () => {
      setIsSubmitting(false);
      router.push('/Dashboard/ExchangePair');
    },
    onError: () => {
      setIsSubmitting(false);
    },
  });
};

  return (
    <div className=" w-full flex  items-center justify-center">
      <div className=" w-[50%]"></div>
      <div className=" w-[50%] flex-col items-center justify-around  ">
        {/* <div className=" flex items-center justify-around"> */}
        {/* <div className=" w-[29%] h-[240px]   border-2 border-[#CAC4D0] rounded-lg">
      <h1 className="  text-center my-14 font-light  text-8xl text-[#FFFFFF]">+</h1>
        </div> */}
        {/* <div  className="  w-[48%] flex  flex-col items-center ">
            <div className=" flex w-full h-[48px] items-center   justify-between ">
                <h1 className="  text-[#FFFFFF] ">ID</h1>
                <h1 className="w-[72%]  text-[#FFFFFF]  text-start ps-[38px] ">0000</h1>
            </div>
            <div className=" flex w-full h-[48px]  items-center justify-between ">
                <h1 className="  text-[#FFFFFF] ">Sequence</h1>
                <input className="placeholder-c-white bg-transparent w-[72%] border-2 border-[#CAC4D0]  rounded-lg h-[48px] " type="text" />
            </div>
            <div className=" flex w-full h-[48px]   items-center justify-between">
            <h1 className="   text-[#FFFFFF] ">Status</h1>
                <h1 className="w-[72%]  text-[#FFFFFF] text-start ps-[38px] ">Active</h1>
            </div>
            <div className=" flex  w-full h-[48px]  items-center justify-between">
            <h1 className="  text-[#FFFFFF]  ">Code</h1>
                <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[72%] border-2 border-[#CAC4D0] " type="text" />
            </div>
        </div> */}
        {/* </div> */}
        <div className="  flex flex-col items-center justify-around">
          <div className=" w-[87%] flex-col items-center justify-center">
         
            <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  ACOM (Bureau Fee)
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center">
                <p className="text-[#FFFFFF] font-normal text-[14px]"> </p>
              </div>
              <div className="flex justify-end w-[32%] items-center">
                <input
                  name="acom_margin"
                  onChange={handleInputChange}
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] text-white p-2 "
                  type="text"
                  value={securityInputData?.acom_margin}
                />
              </div>
            </div>
            <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Sequence
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center"></div>
              <div className="flex justify-end w-[32%] items-center">
                <input
                  name="sequence"
                  onChange={handleInputChange}
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] text-white p-2 "
                  type="text"
                  value={securityInputData?.sequence}
                />
              </div>
            </div>
            {/* <div className=" h-[50px] my-6  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Regulatory Control
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center"></div>
              <div className="flex justify-end w-[32%] items-center ">
                <ToggleButton
                  exchangeSecurityInput={true}
                  className=" border border-white bg-[#670500] rounded-3xl w-[75%] h-[48px]"
                />
              </div>
            </div> */}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Sell Rate Permitted Maximum
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center">
                <p className="text-[#FFFFFF] font-normal text-[14px]">
                  Ref rate +{" "}
                </p>
              </div>
              <div className="flex justify-end w-[32%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Sell Rate Permitted Minimum
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center">
                <p className="text-[#FFFFFF] font-normal text-[14px]">
                  Ref rate -{" "}
                </p>
              </div>
              <div className="flex justify-end w-[32%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Buy Rate Permitted Maximum
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center">
                <p className="text-[#FFFFFF] font-normal text-[14px]">
                  Ref rate +{" "}
                </p>
              </div>
              <div className="flex justify-end w-[32%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Buy Rate Permitted Minimum
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center">
                <p className="text-[#FFFFFF] font-normal text-[14px]">
                  Ref rate -{" "}
                </p>
              </div>
              <div className="flex justify-end w-[32%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
            <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Base Security
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center"></div>
              <div className="flex justify-end w-[32%] items-center">
                <select
                    name="base_security_id"
                  onChange={handleInputChange}
                  className=" w-full overflow-y-hidden bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] text-white "
                >
                  {
                    assetData?.map((data)=>{
                      return(
                       <option key={data?.id} className=" max-w-[100%] bg-bg-authenticated text-white" value={data?.id}>{data?.asset_name}({data?.asset_code})</option>
                      )
                    })
                  }
                </select>
              </div>
            </div>
            <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Quote Security
                </p>
              </div>
              <div className=" w-[15%] flex justify-start items-center"></div>
              <div className="flex justify-end w-[32%] items-center">
                <select
                name="quote_security_id"
                onChange={handleInputChange}
                  className=" w-full overflow-y-hidden bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] text-white "
                >
                  {
                    assetData?.map((data)=>{
                      return(
                       <option key={data?.id} className=" max-w-[100%] bg-bg-authenticated text-white" value={data?.id}>{data?.asset_name}({data?.asset_code})</option>
                      )
                    })
                  }
                </select>
              </div>
            </div>
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  Reference 1 Name
                </p>
              </div>

              <div className="flex justify-end w-[47%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  API Address
                </p>
              </div>

              <div className="flex justify-end w-[47%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
              <div className=" flex justify-start w-[55%] items-center">
                <p className="text-[#FFFFFF]  font-normal text-[14px]">
                  API Token
                </p>
              </div>

              <div className="flex justify-end w-[47%] items-center">
                <input
                  disabled
                  className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                  type="text"
                />
              </div>
            </div> */}
          </div>

          <div className=" py-24 w-[87%] h-[48px] flex items-center justify-between">
            <div className=" flex items-center justify-around">
              <button className=" rounded-lg me-4 text-[#FFFF] border h-[48px] w-[180px] border-[#363E49]">
                {" "}
                Cancel
              </button>
              <button className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border  border-[#363E49]">
                Back
              </button>
            </div>
            <div>
              <button
                onClick={handleCreateClick
                }
                className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border border-[#363E49]"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangePairInput;
