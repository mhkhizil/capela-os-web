import React from "react";

const SecurityInput = () => {
  return (
    <div className=" w-full flex  items-center justify-center">
      <div className=" w-[50%]">Helllo from mleft side</div>
      <div className=" w-[50%] flex-col items-center justify-around  ">
  <div className=" flex items-center justify-around">
  <div className=" w-[29%] h-[240px]   border-2 border-[#CAC4D0]">
      <h1 className="  text-center my-14 font-light  text-8xl text-black">+</h1>
        </div>
        <div  className="  w-[48%] flex  flex-col items-center ">
            <div className=" flex w-full h-[48px] items-center   justify-between ">
                <h1 className="  ">id</h1>
                <h1 className="w-[72%]  text-start ps-[38px] ">0000</h1>
            </div>
            <div className=" flex w-full h-[48px]  items-center justify-between ">
                <h1 className="  ">Sequence</h1>
                <input className="w-[72%] border-2 border-[#CAC4D0]  " type="text" />
            </div>
            <div className=" flex w-full h-[48px]   items-center justify-between">
            <h1 className="   ">Status</h1>
                <h1 className="w-[72%]  text-start ps-[38px] ">Active</h1>
            </div>
            <div className=" flex  w-full h-[48px]  items-center justify-between">
            <h1 className="   ">Code</h1>
                <input  className="w-[72%] border-2 border-[#CAC4D0] " type="text" />
            </div>
        </div>
  </div>
  <div className=" flex flex-col items-center justify-around">
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Financial Security Name</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Issuer SSID Brand Name (i.e. England)</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Adjective (i.e. English)</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Category</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%]  h-[48px] flex items-center justify-between">
    <h1 className="  ">Class</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Type</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Varient (i.e series, maturity, etc.)</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Type</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
    <div className="w-[87%] h-[48px] flex items-center justify-between">
    <h1 className="  ">Varient (i.e series, maturity, etc.)</h1>
    <input  className="w-[39%] border-2 border-[#CAC4D0] " type="text" />
    </div>
  </div>
      </div>
    </div>
  );
};

export default SecurityInput;
