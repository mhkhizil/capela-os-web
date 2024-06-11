"use client";
import { useGetAsset } from "@/app/hooks/assetHooks";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, useState } from "react";

const SecurityInput = ({ params }: { params: { id: string } }) => {
  const router=useRouter()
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
  const {data}=useGetAsset(params.id);
  console.log(data);
  
  return (
    <div className=" w-full flex  items-center justify-center">
      <div className=" w-[50%]"></div>
      <div className=" w-[50%] flex-col items-center justify-around  ">
  <div className=" flex items-center justify-around">
  <div className=" w-[29%] h-[240px]   border-2 border-[#CAC4D0] rounded-lg">
      <h1 className="  text-center my-14 font-light  text-8xl text-[#FFFFFF]">+</h1>
        </div>
        <div  className="  w-[48%] flex  flex-col items-center ">
            <div className=" flex w-full h-[48px] items-center   justify-between ">
                <h1 className="  text-[#FFFFFF] ">ID</h1>
                <h1 className="w-[72%]  text-[#FFFFFF]  text-start ps-[38px] ">0000</h1>
            </div>
            {/* <div className=" flex w-full h-[48px]  items-center justify-between ">
                <h1 className="  text-[#FFFFFF] ">Sequence</h1>
                <input className="placeholder-c-white bg-transparent w-[72%] border-2 border-[#CAC4D0]  rounded-lg h-[48px] " type="text" />
            </div> */}
            <div className=" flex w-full h-[48px]   items-center justify-between">
            <h1 className="   text-[#FFFFFF] ">Status</h1>
                <h1 className="w-[72%]  text-[#FFFFFF] text-start ps-[38px] ">{data?.status}</h1>
            </div>
            <div className=" flex  w-full h-[48px]  items-center justify-between">
            <h1 className="  text-[#FFFFFF]  ">Code</h1>
                <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[72%] border-2 border-[#CAC4D0] text-white p-2 " type="text" value={data?.asset_number}  />
            </div>
        </div>
  </div>
  <div className=" flex flex-col items-center justify-around">
    <div className=" mt-[20px] mb-[30px]  w-[87%] h-[48px]">
    <div className="h-[48px] flex items-center justify-between">
    <h1 className="  text-[#FFFFFF] ">Financial Security Name</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white p-2 " type="text" value={data?.asset_name} />
    </div>
    </div>
   <div className=" mb-[50px]  w-[87%] h-[120px]">
   <div className="h-[48px] my-4 flex items-center justify-between">
    <h1 className="  text-[#FFFFFF] ">Issuer SSID Brand Name (i.e. England)</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2 " type="text" value={data?.issuer} />
    </div>
    <div className="h-[48px] flex items-center justify-between">
    <h1 className=" text-[#FFFFFF]  ">Adjective (i.e. English)</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
   </div>
    <div  className=" mb-[30px]  w-[87%] h-[300px]">
    <div className=" h-[48px] flex items-center justify-between">
    <h1 className=" text-[#FFFFFF]  ">Category</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2" type="text" value={data?.asset_category?.name}/>
    </div>
    <div className=" my-4 h-[48px] flex items-center justify-between">
    <h1 className="  text-[#FFFFFF] ">Class</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2 " type="text" value={data?.asset_class?.name}/>
    </div>
    <div className=" h-[48px] flex items-center justify-between">
    <h1 className=" text-[#FFFFFF]  ">Type</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2 " type="text" value={data?.asset_type?.name} />
    </div>
    <div className=" my-4 h-[48px] flex items-center justify-between">
    <h1 className="  text-[#FFFFFF] ">Varient (i.e series, maturity, etc.)</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className=" h-[48px] flex items-center justify-between">
    <h1 className="  text-[#FFFFFF] ">Type</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className=" my-4 h-[48px] flex items-center justify-between">
    <h1 className="  text-[#FFFFFF] ">Varient (i.e series, maturity, etc.)</h1>
    <input  className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    </div>
   
    <div className=" py-24 w-[87%] h-[48px] flex items-center justify-between">
    <div className=" flex items-center justify-around">
    <button 
    onClick={()=>router.back()}
    className=" rounded-lg me-4 text-[#FFFF] border h-[48px] w-[180px] border-[#363E49]"> Cancel</button>
    <button 
    onClick={()=>router.back()}
    className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border  border-[#363E49]">Back</button>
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

export default SecurityInput;
