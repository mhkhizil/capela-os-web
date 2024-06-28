"use client";
import CapellaSelect, {
  SelectOption,
} from "@/app/component/CapellaSelect/CapellaSelect";
import {
  asset_category,
  asset_class,
  asset_type,
  exchangeSecurity,
  exchangeSecurityCreateSchema,
} from "@/app/core/data/dto/assetDto";
import {
  UseCreateUpdateAsset,
  useGetAllAssetCategories,
  useGetAllAssetTypes,
  useGetAsset,
  useGetAssetClassesByCategoryId,
  useGetAssetTypesByClassId,
  useUpdateAsset,
} from "@/app/hooks/assetHooks";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

const SecurityInputCreateForm = () => {
  const [categories, setCategories] = useState<SelectOption[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<asset_category>();
  const [selectedClass, setSelectedClass] = useState<asset_class>();
  const [selectedType, setSelectedType] = useState<asset_type>();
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
    setValue,
  } = useForm<exchangeSecurityCreateSchema>();

  const assetCategoryList = useGetAllAssetCategories();
  const assetClassList = useGetAssetClassesByCategoryId(
    selectedCategory?.id || null
  );
  const assetTypeList = useGetAssetTypesByClassId(selectedClass?.id || null);

  useEffect(() => {
    const currentCategories = assetCategoryList.data?.map((category) => {
      return {
        label: category.name,
        value: category.id.toString(),
      };
    });
    if (currentCategories) {
      setCategories(currentCategories);
    }
    if(assetCategoryList.data){
      if(assetCategoryList.data?.length > 0){
        setSelectedCategory(assetCategoryList.data[0])
      }
    }
  }, [assetCategoryList.data]);

  useEffect(() => {
    if (assetClassList?.data) {
      const currentClasses = assetClassList.data?.map((currentClass) => {
        return {
          label: currentClass.name,
          value: currentClass.id.toString(),
        };
      });
      if (currentClasses) {
        setClasses(currentClasses);
      }

      setSelectedClass(assetClassList?.data?.[0]);
    }
  }, [assetClassList.data]);

  useEffect(() => {
    
    if (assetTypeList?.data) {
      const currentTypes = assetTypeList.data?.map((type) => {
        return {
          label: type.name,
          value: type.id.toString(),
        };
      });
      if (currentTypes) {
        setTypes(currentTypes);
      }

      setSelectedType(assetTypeList?.data?.[0]);
      setValue("asset_type_id", assetTypeList?.data?.[0].id);
    }
  }, [assetTypeList.data,setValue]);
  
  const createSecurityData = UseCreateUpdateAsset();

  const submitCreateData = handleSubmit(async (credentials) => {
    credentials.currency = "None";

    // console.log(credentials);

    createSecurityData.mutate(credentials);
  });

  const onCategorySelected = (selectedValue: string) => {
    setSelectedCategory(
      assetCategoryList?.data?.filter(
        (category) => category.id === parseInt(selectedValue)
      )[0]
    );
  };
  const onClassSelected = (selectedValue: string) => {
    setSelectedClass(
      assetClassList?.data?.filter(
        (currentClass) => currentClass.id === parseInt(selectedValue)
      )[0]
    );
  };
  const onTypeSelected = (selectedValue: string) => {
    setValue("asset_type_id", parseInt(selectedValue));
    setSelectedType(
      assetTypeList?.data?.filter(
        (currentType) => currentType.id === parseInt(selectedValue)
      )[0]
    );
  };

  return (
    <form className="flex  flex-shrink-0" onSubmit={submitCreateData}>
      <div className="flex w-[50%] "></div>
      <div className="flex min-w-[50%]  flex-col pl-[20px]  pr-[40px] flex-shrink-0">
        <div className="flex-shrink-0 flex items-end justify-start mb-[32px]">
          <div className=" w-[50%] relative h-[240px]">
            <div className="flex absolute bottom-0  w-[80%] h-[230px] border-[1px] flex-col border-white items-center justify-center rounded-[8px] gap-y-[10px]">
              {/* {data && (
                <Image
                  className={`  w-[150px] h-[150px] object-cover rounded-full`}
                  width={40}
                  height={40}
                  src={data?.icon}
                  alt=""
                />
              )} */}
              <div className="  text-center  font-light  text-[14px] text-[#FFFFFF]">
                upload
              </div>
              <div className=" flex w-full items-center justify-center text-center  font-light  text-[14px] text-[#FFFFFF]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="34"
                  viewBox="0 0 36 34"
                  fill="none"
                >
                  <path
                    d="M17.9999 1.61539V32.3846M34.6666 17H1.33325"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="  text-center  font-light  text-[14px] text-[#FFFFFF]">
                Icon
              </div>
            </div>
          </div>
          <div className="w-[60%] flex-col items-center justify-end ">
            {/* <div className=" flex w-full h-[48px] items-center   justify-between ">
              <div className=" w-[20%] text-[#FFFFFF] ">FSID</div>
              <div className="w-[70%]  text-[#FFFFFF]    ">{data?.id}</div>
            </div> */}

            {/* <div className=" flex w-full h-[48px]   items-center justify-between">
              <div className="w-[20%]   text-[#FFFFFF] ">Status</div>
              <div className="w-[70%]  text-[#FFFFFF]">{data?.status}</div>
            </div> */}
            <div className=" flex  w-full h-[48px]  items-center justify-between">
              <div className="  text-[#FFFFFF]  ">Code</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[72%] border-2 border-[#CAC4D0] text-white p-2 "
                type="text"
                {...register("security_code", {
                  required: "asset code is required",
                })}
              />
            </div>
          </div>
        </div>
        <div className=" flex flex-col items-start justify-start">
          <div className="flex w-full flex-col  gap-y-[15px] ">
            <div className="h-[48px] flex items-center justify-between ">
              <div className="  text-[#FFFFFF] ">Security Number</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white p-2 "
                type="text"
                {...register("security_number", {
                  required: "security number is required",
                })}
                // value={data?.asset_name}
              />
            </div>
            <div className="h-[48px] flex items-center justify-between ">
              <div className="  text-[#FFFFFF] ">Financial Security Name</div>
              <input
                className="rounded-lg h-[48px] placeholder-c-white bg-transparent w-[39%] border-2 border-[#CAC4D0] text-white p-2 "
                type="text"
                {...register("security_name", {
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
                  options={categories}
                  value={{
                    value: selectedCategory?.id.toString() || "",
                    label: selectedCategory?.name || "",
                  }}
                />
              </div>
            </div>
            <div className="h-[48px] flex items-center justify-between">
              <div className="  text-[#FFFFFF] ">Class</div>
              <div className=" w-[39%]">
                <CapellaSelect
                  onSelect={onClassSelected}
                  options={classes}
                  value={{
                    value: selectedClass?.id.toString() || "",
                    label: selectedClass?.name || "",
                  }}
                />
              </div>
            </div>
            <div className="h-[48px] flex items-center justify-between">
              <div className="  text-[#FFFFFF] ">Type</div>
              <div className=" w-[39%]">
                <CapellaSelect
                  onSelect={onTypeSelected}
                  options={types}
                  value={{
                    value: selectedType?.id.toString() || "",
                    label: selectedType?.name || "",
                  }}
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

export default SecurityInputCreateForm;
