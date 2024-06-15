"use client";
import CapellaSelect, {
  SelectOption,
} from "@/app/component/CapellaSelect/CapellaSelect";
import { exchangeSecurity } from "@/app/core/data/dto/assetDto";
import {
  UseCreateUpdateAsset,
  useGetAsset,
  useUpdateAsset,
} from "@/app/hooks/assetHooks";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";

const SecurityInput = ({ params }: { params: { id: string } }) => {
  const [categories, setCategories] = useState<SelectOption[]>([]);
  const [types, setTypes] = useState<SelectOption[]>([]);
  const [classes, setClasses] = useState<SelectOption[]>([]);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
    setFocus,
    reset,
  } = useForm<exchangeSecurity>();
  const { data } = useGetAsset(params.id);
  const updateSecurityData = useUpdateAsset();
  const createSecurityData = UseCreateUpdateAsset();

  const updateData = () => {
    updateSecurityData.mutate(data || null);
  };
  const submitUpdateData = handleSubmit(async (credentials) => {
    updateSecurityData.mutate(credentials);
    // createSecurityData.mutate({
    //   security_code: "test code",
    //   security_name: "test name",
    //   security_number: "91",
    //   bureau_account_id: 1234,
    //   currency: "test currency",
    //   asset_type_id: 0,
    //   issuer: "test issuer",
    //   sub_division: "test sub division",
    //   unit: "test unit",
    // });
  });

  useEffect(() => {
    reset(data);
  }, [data, reset]);

  const onCategorySelected = (selectedValue: string) => {
    console.log(selectedValue);
  };
  const onClassSelected = (selectedValue: string) => {
    console.log(selectedValue);
  };
  const onTypeSelected = (selectedValue: string) => {
    console.log(selectedValue);
  };

  return (
    <form className="flex  flex-shrink-0" onSubmit={submitUpdateData}>
      <div className="flex w-[50%] "></div>
      <div className="flex min-w-[50%]  flex-col pl-[20px]  pr-[40px] flex-shrink-0">
        <div className="flex-shrink-0 flex items-end justify-start mb-[32px]">
          {/* <div className=" w-[50%] h-[240px]   border-2 border-[#CAC4D0] rounded-lg">
            <div className="  text-center my-14 font-light  text-8xl text-[#FFFFFF]">
              +
            </div>
          </div> */}
          <div className=" w-[50%] relative h-[240px]">
            <div className="flex absolute bottom-0  w-[80%] h-[230px] border-2 border-white items-center justify-center">
              {data && (
                <Image
                  className={`  w-[150px] h-[150px] object-cover rounded-full`}
                  width={40}
                  height={40}
                  src={data?.icon}
                  alt=""
                />
              )}
            </div>
          </div>
          <div className="w-[60%] flex-col items-center justify-end ">
            <div className=" flex w-full h-[48px] items-center   justify-between ">
              <div className=" w-[20%] text-[#FFFFFF] ">FSID</div>
              <div className="w-[70%]  text-[#FFFFFF]    ">{data?.id}</div>
            </div>

            <div className=" flex w-full h-[48px]   items-center justify-between">
              <div className="w-[20%]   text-[#FFFFFF] ">Status</div>
              <div className="w-[70%]  text-[#FFFFFF]">{data?.status}</div>
            </div>
            <div className=" flex  w-full h-[48px]  items-center justify-between">
              <div className="  text-[#FFFFFF]  ">Code</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[72%] border-2 border-[#CAC4D0] text-white p-2 "
                type="text"
                {...register("asset_code", {
                  required: "asset code is required",
                })}
              />
            </div>
          </div>
        </div>
        <div className=" flex flex-col items-start justify-start">
          <div className="flex w-full flex-col  gap-y-[15px] ">
            <div className="h-[48px] flex items-center justify-between ">
              <div className="  text-[#FFFFFF] ">Financial Security Name</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white p-2 "
                type="text"
                {...register("asset_name", {
                  required: "asset name is required",
                })}
                // value={data?.asset_name}
              />
            </div>
            <div className="h-[48px]  flex items-center justify-between">
              <div className=" text-[#FFFFFF] ">
                Issuer SSID Brand Name (i.e. England)
              </div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2 "
                type="text"
                {...register("issuer", {
                  required: "issuer is required",
                })}
              />
            </div>
            <div className="h-[48px]  flex items-center justify-between">
              <div className=" text-[#FFFFFF]  ">Category</div>

              <div className="flex w-[39%]">
                <CapellaSelect
                  onSelect={onCategorySelected}
                  // options={categories}
                />
              </div>
            </div>
            <div className="h-[48px] flex items-center justify-between">
              <div className="  text-[#FFFFFF] ">Class</div>
              <div className=" w-[39%]">
                <CapellaSelect
                  onSelect={onClassSelected}
                  // options={classes}
                />
              </div>
            </div>
            <div className="h-[48px] flex items-center justify-between">
              <div className="  text-[#FFFFFF] ">Type</div>
              <div className=" w-[39%]">
                <CapellaSelect
                  onSelect={onTypeSelected}
                  //  options={types}
                />
              </div>
            </div>
            <div className="h-[48px] flex items-center justify-between">
              <div className="  text-[#FFFFFF] ">Unit</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2 "
                type="text"
                {...register("unit", {
                  required: "issuer is required",
                })}
              />
            </div>
            <div className="h-[48px] flex items-center justify-between">
              <div className="  text-[#FFFFFF] ">Subunit</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white px-2 "
                type="text"
                {...register("sub_division", {
                  required: "issuer is required",
                })}
              />
            </div>
          </div>

          <div className="mt-[96px]  w-full h-full   mb-[24px] flex-shrink">
            <div className=" flex w-full items-center justify-start">
              <div>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className=" rounded-lg me-4 text-[#FFFF] border h-[48px] w-[180px] border-[#363E49] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
                >
                  {" "}
                  Cancel
                </button>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border  mr-[50px] border-[#363E49] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
                >
                  Back
                </button>
              </div>
              <div className="flex w-full justify-end flex-shrink">
                <button
                  type="submit"
                  className=" rounded-lg text-[#FFFF] h-[48px] w-[180px] border border-[#363E49] hover:bg-[#363E49] focus:outline-none focus:ring-[2px] focus:ring-[#FFFFFF]"
                >
                  Finish
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SecurityInput;
