"use client";
import ToggleButton from "@/app/component/theme/ToggleButton";
import { exchangeList, exchangePairListUpdateData, Setting } from "@/app/core/data/dto/exchangeListDto";
import { exchangeUpdateData } from "@/app/core/data/dto/exchangePairDto";
import { useGetSingleExchangeList, useUpdateExchangePairList } from "@/app/hooks/exchangeListHooks";
import React, { ChangeEvent, useEffect, useState } from "react";

const ExchangeListInput = ({ params }: { params: { id: string } }) => {
  const [securityInputData, setSecurityInputData] = useState({});
  const [updateData,setUpdateData]=useState<exchangePairListUpdateData|{}>({});
  const [inputController, setInputController] = useState<{ id: number,volume:string|null,increment:string|null }[]>([]);
  const [currentInput, setCurrentInput] = useState<number>();
  const [previousInput, setPreviousInput] = useState<number>();
  const [buyState, setBuyState] = useState(true);
  const [sellState, setSellState] = useState(false);
  const [deleteController1, setdeleteController1] = useState(false);
  const [deleteController2, setdeleteController2] = useState(false);
  const [deleteController3, setdeleteController3] = useState(false);
  const { data }:{ data?:exchangeList}  = useGetSingleExchangeList(params?.id);
const result=useUpdateExchangePairList()

  const lotSettings = data?.lot_settings;
  const extractedData = lotSettings?.map((setting:Setting) => ({
    id: setting.id,
    volume: setting?.cash_balance_amount_display,
    increment: setting?.update_rate_amount_display
  }))?? [];
  useEffect(()=>{
setUpdateData({
  asom_margin: data?.asom_margin?data?.asom_margin:0.00,
  abom_margin: data?.abom_margin?data?.abom_margin:0.00,
  base_account_id: data?.base_account?.id,
  quote_account_id: data?.quote_account?.id,
  lot_settings: []
})
  },[data])
useEffect(()=>{
setInputController(extractedData)
},[data])
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUpdateData({
      ...updateData,
      [name]: value,
    });
  };
  function handleAddClick() {
    setInputController((prevInputController) => [
      ...prevInputController,
      { id: prevInputController.length + 1 ,volume:null,increment:null},
    ]);
  }

  function handleRemoveClick(id: number) {
    setInputController((prevInputController) =>
      prevInputController.filter((item) => item.id !== id)
    );
  }
  useEffect(() => {
    if (currentInput !== previousInput) {
      setdeleteController3(true);
      setPreviousInput(currentInput);
    }
  }, [currentInput, previousInput]);
  return (
    <div className=" w-full flex  items-center justify-center">
      <div className=" w-[50%]"></div>
      <div className=" w-[50%] flex-col items-center justify-around  ">
        <div className="  flex flex-col items-center justify-around">
          <div className=" w-[87%] flex-col items-center justify-center">
            <div className="h-[50px]  my-4 flex items-center justify-around">
              <div className=" flex items-center justify-start w-[55%]">
                <p className="text-[#FFFFFF]  font-bold text-[14px]">
                  {data?.exchange_pair?.base_security?.asset_code}/{" "}
                  <span className=" font-normal text-[14px]text-[#FFFFFF]">
                    {data?.exchange_pair?.quote_security?.asset_code}
                  </span>
                </p>
              </div>
              <div className=" w-[15%] items-center flex justify-start"></div>
              <div className="flex justify-end w-[32%] items-center border-2 border-[#CAC4D0] h-[48px] rounded-lg">
                <button
                  onClick={() => {
                    setBuyState(true);
                    setSellState(false);
                    setdeleteController1(false);
                    setdeleteController2(false);
                    setdeleteController3(false);
                  }}
                  className={` ${
                    buyState && "bg-[#363E49]"
                  } text-[#FFFFFF] font-normal text-[14px] w-[50%]  hover:bg-[#363E49] h-full`}
                >
                  Buy
                </button>
                <button
                  onClick={() => {
                    setBuyState(false);
                    setSellState(true);
                    setdeleteController1(false);
                    setdeleteController2(false);
                    setdeleteController3(false);
                  }}
                  className={` ${
                    sellState && "bg-[#363E49]"
                  } text-[#FFFFFF] font-normal text-[14px] w-[50%] hover:bg-[#363E49] h-full`}
                >
                  Sell
                </button>
              </div>
            </div>

            {buyState && (
              <>
                <div className=" h-[50px] my-6  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      List
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF] font-normal text-[14px]">
                      Status{" "}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center ">
                    <ToggleButton
                      exchangeListInput={true}
                      className=" border border-white bg-[#1D2127] rounded-3xl w-[75%] h-[48px]"
                    />
                  </div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      Base Account
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      {data?.exchange_pair?.base_security?.asset_code}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center">
                  <select  className=" p-2 text-white w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " name="" id="">
                    <option  value={data?.base_account?.id}>{data?.base_account?.account_number_display?data?.base_account?.account_number_display:'0000 0000 0000 0000'}</option>
                  </select>
                  </div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      Quote Account
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      {data?.exchange_pair?.quote_security?.asset_code}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center">
                  <select className=" p-2 text-white w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " name="" id="">
                    <option  value={data?.quote_account?.id}>{data?.quote_account?.account_number_display?data?.quote_account?.account_number_display:'0000 0000 0000 0000'}</option>
                  </select>
                  </div>
                </div>
                <div className=" h-[50px] my-6  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      ABOM
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF] font-normal text-[14px]">
                   
                      {data?.exchange_pair?.quote_security?.asset_code}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center ">
                    <input
                      className=" p-2 text-white w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                      type="text"
                      value={data?.abom_margin ?data?.abom_margin:'0.00'}
                  
                    />
                  </div>
                </div>
           
              
                <div className="h-[50px]  my-4 flex items-center justify-around">
                  <div className=" flex items-center justify-start w-[55%]">
                    <p className="text-[#FFFFFF]  font-bold text-[14px]">
                      Buy Rate Update Lot
                    </p>
                  </div>
                  <div className=" w-[15%] items-center flex justify-start"></div>
                  <div className="flex justify-center w-[32%] items-center">
                    <p className="text-[#FFFFFF] ps-16 font-normal text-[14px] w-[50%] text-center">
                      Volume
                    </p>
                    <p className="text-[#FFFFFF]  font-normal text-[14px] text-end w-[50%]">
                      Increment
                    </p>
                  </div>
                </div>

                {inputController?.map((input) => (
                  <div className=" h-[50px] my-4  flex items-center justify-around">
                    <div className=" flex justify-start w-[55%] items-center">
                      <p className="text-[#FFFFFF]  font-normal text-[14px]">
                        {input?.id}
                      </p>
                    </div>
                    <div className=" w-[15%] flex justify-start items-center">
                      <p
                        onClick={() => {
                          setdeleteController3(!deleteController3);
                          setPreviousInput(currentInput);
                          setCurrentInput(input?.id);
                        }}
                        className=" cursor-pointer text-[#FFFFFF] font-normal text-[14px] border border-white p-1"
                      >
                        <svg
                          width="4"
                          height="11"
                          viewBox="0 0 4 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2 2.14062V2.14578M2 5.75V5.75516M2 9.35938V9.36453M2 2.65625C1.86739 2.65625 1.74021 2.60193 1.64645 2.50523C1.55268 2.40853 1.5 2.27738 1.5 2.14062C1.5 2.00387 1.55268 1.87272 1.64645 1.77602C1.74021 1.67932 1.86739 1.625 2 1.625C2.13261 1.625 2.25979 1.67932 2.35355 1.77602C2.44732 1.87272 2.5 2.00387 2.5 2.14062C2.5 2.27738 2.44732 2.40853 2.35355 2.50523C2.25979 2.60193 2.13261 2.65625 2 2.65625ZM2 6.26562C1.86739 6.26562 1.74021 6.2113 1.64645 6.1146C1.55268 6.0179 1.5 5.88675 1.5 5.75C1.5 5.61325 1.55268 5.4821 1.64645 5.3854C1.74021 5.2887 1.86739 5.23438 2 5.23438C2.13261 5.23438 2.25979 5.2887 2.35355 5.3854C2.44732 5.4821 2.5 5.61325 2.5 5.75C2.5 5.88675 2.44732 6.0179 2.35355 6.1146C2.25979 6.2113 2.13261 6.26562 2 6.26562ZM2 9.875C1.86739 9.875 1.74021 9.82068 1.64645 9.72398C1.55268 9.62728 1.5 9.49613 1.5 9.35938C1.5 9.22262 1.55268 9.09147 1.64645 8.99477C1.74021 8.89807 1.86739 8.84375 2 8.84375C2.13261 8.84375 2.25979 8.89807 2.35355 8.99477C2.44732 9.09147 2.5 9.22262 2.5 9.35938C2.5 9.49613 2.44732 9.62728 2.35355 9.72398C2.25979 9.82068 2.13261 9.875 2 9.875Z"
                            stroke="#CAC4D0"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </p>
                    </div>
                    <div className="flex justify-between w-[32%] items-center ">
                      {!deleteController3 || currentInput !== input?.id ? (
                        <>
                          <input
                            className="p-2 text-white w-[45%]  placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-sm h-[48px] "
                            type="text"
                            value={input?.volume?input?.volume:'0.00'}
                          />
                          <input
                            className="p-2 text-white w-[45%]  placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-sm h-[48px] "
                            type="text"
                            value={input?.increment?input?.increment:'0.00'}
                          />
                        </>
                      ) : (
                        ""
                      )}
                      {deleteController3 && currentInput === input?.id ? (
                        <div className="h-[50px]  p-2 rounded-lg w-full bg-white flex items-center justify-between">
                          <p className="text-black  font-normal text-[14px]">
                            Do you want to delete ?
                          </p>
                          <p
                            onClick={() => handleRemoveClick(input?.id)}
                            className=" cursor-pointer text-red-500  underline  font-normal text-[14px]"
                          >
                            Delete
                          </p>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                ))}
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div
                    onClick={handleAddClick}
                    className=" cursor-pointer flex justify-start w-[55%] items-center"
                  >
                    <p className=" cursor-pointer text-[#FFFFFF]  font-normal text-[20px]  border border-white p-1 text-start rounded-md">
                      +
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center"></div>
                  <div className="flex justify-between w-[32%] items-center "></div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      [ ] Put on-hold all my Orders during off-Business-Hour.
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center"></div>
                  <div className="flex justify-end w-[32%] items-center"></div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      [ ] Cancel all my Update Orders at the end of each
                      Business Hour.
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center"></div>
                  <div className="flex justify-end w-[32%] items-center"></div>
                </div>
              
              </>
            )}
            {sellState && (
              <>
                <div className=" h-[50px] my-6  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      List
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF] font-normal text-[14px]">
                      Status{" "}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center ">
                    <ToggleButton
                      exchangeListInput={true}
                      className=" border border-white bg-[#1D2127] rounded-3xl w-[75%] h-[48px]"
                    />
                  </div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      Base Account
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      {data?.exchange_pair?.base_security?.asset_code}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center">
                  <select  className=" p-2 text-white w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " name="" id="">
                    <option  value={data?.base_account?.id}>{data?.base_account?.account_number_display?data?.base_account?.account_number_display:'0000 0000 0000 0000'}</option>
                  </select>
                  </div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      Quote Account
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      {data?.exchange_pair?.quote_security?.asset_code}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center">
                  <select className=" p-2 text-white w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " name="" id="">
                    <option  value={data?.quote_account?.id}>{data?.quote_account?.account_number_display?data?.quote_account?.account_number_display:'0000 0000 0000 0000'}</option>
                  </select>
                  </div>
                </div>
                <div className=" h-[50px] my-6  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      ASOM
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center">
                    <p className="text-[#FFFFFF] font-normal text-[14px]">
                   
                      {data?.exchange_pair?.quote_security?.asset_code}
                    </p>
                  </div>
                  <div className="flex justify-end w-[32%] items-center ">
                    <input
                      className=" p-2 text-white w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] "
                      type="text"
                      value={data?.asom_margin ?data?.asom_margin:'0.00'}
                  
                    />
                  </div>
                </div>
            
          
                <div className="h-[50px]  my-4 flex items-center justify-around">
                  <div className=" flex items-center justify-start w-[55%]">
                    <p className="text-[#FFFFFF]  font-bold text-[14px]">
                      Buy Rate Update Lot
                    </p>
                  </div>
                  <div className=" w-[15%] items-center flex justify-start"></div>
                  <div className="flex justify-center w-[32%] items-center">
                    <p className="text-[#FFFFFF] ps-16 font-normal text-[14px] w-[50%] text-center">
                      Volume
                    </p>
                    <p className="text-[#FFFFFF]  font-normal text-[14px] text-end w-[50%]">
                      Increment
                    </p>
                  </div>
                </div>
                {inputController?.map((input) => (
                  <div className=" h-[50px] my-4  flex items-center justify-around">
                    <div className=" flex justify-start w-[55%] items-center">
                      <p className="text-[#FFFFFF]  font-normal text-[14px]">
                        {input?.id}
                      </p>
                    </div>
                    <div className=" w-[15%] flex justify-start items-center">
                      <p
                        onClick={() => {
                          setdeleteController3(!deleteController3);
                          setPreviousInput(currentInput);
                          setCurrentInput(input?.id);
                        }}
                        className=" cursor-pointer text-[#FFFFFF] font-normal text-[14px] border border-white p-1"
                      >
                        <svg
                          width="4"
                          height="11"
                          viewBox="0 0 4 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2 2.14062V2.14578M2 5.75V5.75516M2 9.35938V9.36453M2 2.65625C1.86739 2.65625 1.74021 2.60193 1.64645 2.50523C1.55268 2.40853 1.5 2.27738 1.5 2.14062C1.5 2.00387 1.55268 1.87272 1.64645 1.77602C1.74021 1.67932 1.86739 1.625 2 1.625C2.13261 1.625 2.25979 1.67932 2.35355 1.77602C2.44732 1.87272 2.5 2.00387 2.5 2.14062C2.5 2.27738 2.44732 2.40853 2.35355 2.50523C2.25979 2.60193 2.13261 2.65625 2 2.65625ZM2 6.26562C1.86739 6.26562 1.74021 6.2113 1.64645 6.1146C1.55268 6.0179 1.5 5.88675 1.5 5.75C1.5 5.61325 1.55268 5.4821 1.64645 5.3854C1.74021 5.2887 1.86739 5.23438 2 5.23438C2.13261 5.23438 2.25979 5.2887 2.35355 5.3854C2.44732 5.4821 2.5 5.61325 2.5 5.75C2.5 5.88675 2.44732 6.0179 2.35355 6.1146C2.25979 6.2113 2.13261 6.26562 2 6.26562ZM2 9.875C1.86739 9.875 1.74021 9.82068 1.64645 9.72398C1.55268 9.62728 1.5 9.49613 1.5 9.35938C1.5 9.22262 1.55268 9.09147 1.64645 8.99477C1.74021 8.89807 1.86739 8.84375 2 8.84375C2.13261 8.84375 2.25979 8.89807 2.35355 8.99477C2.44732 9.09147 2.5 9.22262 2.5 9.35938C2.5 9.49613 2.44732 9.62728 2.35355 9.72398C2.25979 9.82068 2.13261 9.875 2 9.875Z"
                            stroke="#CAC4D0"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </p>
                    </div>
                    <div className="flex justify-between w-[32%] items-center ">
                      {!deleteController3 || currentInput !== input?.id ? (
                        <>
                        <input
                            className="p-2 text-white w-[45%]  placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-sm h-[48px] "
                            type="text"
                            value={input?.volume?input?.volume:'0.00'}
                          />
                          <input
                            className="p-2 text-white w-[45%]  placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-sm h-[48px] "
                            type="text"
                            value={input?.increment?input?.increment:'0.00'}
                          />
                        </>
                      ) : (
                        ""
                      )}
                      {deleteController3 && currentInput === input?.id ? (
                        <div className="h-[50px]  p-2 rounded-lg w-full bg-white flex items-center justify-between">
                          <p className="text-black  font-normal text-[14px]">
                            Do you want to delete ?
                          </p>
                          <p
                            onClick={() => handleRemoveClick(input?.id)}
                            className=" cursor-pointer text-red-500  underline  font-normal text-[14px]"
                          >
                            Delete
                          </p>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                ))}
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div
                    onClick={handleAddClick}
                    className=" flex justify-start w-[55%] items-center"
                  >
                    <p className="text-[#FFFFFF]  font-normal text-[20px]  border border-white p-1 text-start rounded-md">
                      +
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center"></div>
                  <div className="flex justify-between w-[32%] items-center "></div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      [ ] Put on-hold all my Orders during off-Business-Hour.
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center"></div>
                  <div className="flex justify-end w-[32%] items-center"></div>
                </div>
                <div className=" h-[50px] my-4  flex items-center justify-around">
                  <div className=" flex justify-start w-[55%] items-center">
                    <p className="text-[#FFFFFF]  font-normal text-[14px]">
                      [ ] Cancel all my Update Orders at the end of each
                      Business Hour.
                    </p>
                  </div>
                  <div className=" w-[15%] flex justify-start items-center"></div>
                  <div className="flex justify-end w-[32%] items-center"></div>
                </div>
              </>
            )}
            {/* <div className=" h-[50px] my-4  flex items-center justify-around">
     <div className=" flex justify-start w-[55%] items-center">
            <p className="text-[#FFFFFF]  font-normal text-[14px]">Reference 1 Name</p>
        </div>
    
        <div className="flex justify-end w-[47%] items-center">
        <input className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " type="text" />
        </div>
     </div>
     <div className=" h-[50px] my-4  flex items-center justify-around">
     <div className=" flex justify-start w-[55%] items-center">
            <p className="text-[#FFFFFF]  font-normal text-[14px]">API Address</p>
        </div>
    
        <div className="flex justify-end w-[47%] items-center">
        <input className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " type="text" />
        </div>
     </div>
     <div className=" h-[50px] my-4  flex items-center justify-around">
     <div className=" flex justify-start w-[55%] items-center">
            <p className="text-[#FFFFFF]  font-normal text-[14px]">API Token</p>
        </div>
    
        <div className="flex justify-end w-[47%] items-center">
        <input className=" w-full placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " type="text" />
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
              <button onClick={()=>result.mutate({id:'1',data:{
  "asom_margin": 0,
  "abom_margin": 0,
  "base_account_id": 0,
  "quote_account_id": 0,
  "lot_settings": []
}})} className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border border-[#363E49]">
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangeListInput;
