"use client";
import React, { ChangeEvent, useState } from "react";

const ExchangeSecurityInput = () => {
  const [securityInputData,setSecurityInputData]=useState({

  })
  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    
      setSecurityInputData({
        ...securityInputData,
        [name]: value,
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
     <div className="  flex items-center justify-around">
     <div className=" flex justify-start w-[55%]">
            <p className="text-[#FFFFFF]  font-bold text-[14px]">USDC/ <span className=" font-normal text-[14px]text-[#FFFFFF]">MMK</span></p>
        </div>
        <div className=" w-[15%] flex justify-start">
            <p className="text-[#34C85A] font-bold text-[14px]">Active<span className="text-[#FFFFFF] font-normal text-[14px]"> since</span> </p>
        </div>
        <div className="flex justify-end w-[30%]">
            <p className="text-[#FFFFFF]  font-bold text-[14px]">00/00/0000 00:00</p>
        </div>
     </div>
     <div className="  flex items-center justify-around">
     <div className=" flex justify-start w-[55%]">
            <p className="text-[#FFFFFF]  font-bold text-[14px]">ACOM (Bureau Fee)</p>
        </div>
        <div className=" w-[15%] flex justify-start">
            <p className="text-[#34C85A] font-bold text-[14px]">MMK </p>
        </div>
        <div className="flex justify-end w-[30%]">
        <input className="placeholder-c-white bg-transparent  border-2 border-[#CAC4D0]  rounded-lg h-[48px] " type="text" />
        </div>
     </div>
  </div>
   
    <div className=" py-24 w-[87%] h-[48px] flex items-center justify-between">
    <div className=" flex items-center justify-around">
    <button className=" rounded-lg me-4 text-[#FFFF] border h-[48px] w-[180px] border-[#363E49]"> Cancel</button>
    <button className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border  border-[#363E49]">Back</button>
    </div>
    <div>
      <button className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border border-[#363E49]">Finish</button>
      </div>
    </div>
  </div>
      </div>
    </div>
  );
};

export default ExchangeSecurityInput;
