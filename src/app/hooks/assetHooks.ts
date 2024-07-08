'use client'
import { useMutation, useQuery } from "@tanstack/react-query";

import { TransformJson } from "../util/jsonTransformer";
import { asset_category, asset_class, asset_type, exchangeSecurity, exchangeSecurityCreateSchema } from "../core/data/dto/assetDto";
import { useRouter } from "next/navigation";


export const useGetAllAssets = () => {
  return useQuery({
    queryKey: ['exchangeSecurity'],
    queryFn: async ():Promise<exchangeSecurity[]> => {
      const response = await fetch(`/api/assets/getAllAssets/`, {
        method: "GET",
        
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange security list!");
      }
      const data = await response.json();
            
      return data?.data?.response as exchangeSecurity[];
      
    },
    refetchOnWindowFocus: false,
    retry: false,
    
  });
};
export const useGetAsset = (updateData:string) => {
  return useQuery({
    queryKey: ['exchangeSecurity',updateData],
    queryFn: async ({queryKey}):Promise<exchangeSecurity> => {
      const response = await fetch(`/api/assets/getAsset/`, {
        method: "POST",
        body: JSON.stringify({ id:queryKey[1]}),
        
      });
      
      
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange security asset!");
      }
      const data = await response.json();
            
            
      return data?.data?.response as exchangeSecurity;
      
    },
    refetchOnWindowFocus: false,
    retry: false,
    
  });
};

export const useUpdateAsset = () => {
  const router=useRouter()
  return useMutation({
    mutationKey: ['exchangeSecurity'],
    mutationFn: async (updateData:exchangeSecurity | null):Promise<exchangeSecurity> => {
      if(!updateData){
        throw new Error("Data cannot be empty");
      }
      const response = await fetch(`/api/assets/updateAsset/`, {
        method: "PUT",
        body: JSON.stringify(updateData),
        
      });
      
      
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange security asset!");
      }
      const data = await response.json();
            // console.log(data);
            
      return data?.data?.response as exchangeSecurity;
      
    },
    
    retry: false,
    onSettled:()=>{
      router.push(`/Dashboard/ExchangeSecurity`)
    }
  },
);
};

export const UseCreateUpdateAsset = () => {
  const router=useRouter()
  return useMutation({
    mutationKey: ['exchangeSecurity'],
    mutationFn: async (updateData:exchangeSecurityCreateSchema | null):Promise<exchangeSecurity> => {
      if(!updateData){
        throw new Error("Data cannot be empty");
      }
      const response = await fetch(`/api/assets/createAsset/`, {
        method: "POST",
        body: JSON.stringify(updateData),
        
      });
      
      
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange security asset!");
      }
      const data = await response.json();
            // console.log(data);
            
      return data?.data?.response as exchangeSecurity;
      
    },
    
    retry: false,
    onSettled:()=>{
      router.push(`/Dashboard/ExchangeSecurity`)
    }
  });
};

export const useGetAllAssetTypes = () => {
  return useQuery({
    queryKey: ["asset_type"],
    queryFn: async (): Promise<asset_type[]> => {
      const response = await fetch(`/api/asset-types/getAllAssetTypes`, {
        method: "GET",
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch asset types!");
      }
      const data = await response.json();
      
      return data?.data?.response as asset_type[];
    },
    refetchOnWindowFocus: false,
    retry: false,
    
  });
};

export const useGetAllAssetCategories = () => {
  return useQuery({
    queryKey: ["asset_type"],
    queryFn: async (): Promise<asset_category[]> => {
      const response = await fetch(`/api/asset-category/getAllAssetCategories`, {
        method: "GET",
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch asset types!");
      }
      const data = await response.json();
      
      return data?.data?.response as asset_category[];
    },
    refetchOnWindowFocus: false,
    retry: false,
    
  });
};

export const useGetAssetClassesByCategoryId = (id:number | null) => {
  return useQuery({
    queryKey: ["asset_class_by_categoryId",id],
    queryFn: async (): Promise<asset_class[]> => {
      
      const response = await fetch(`/api/asset-category/getAssetClassesByCategoryId`, {
        method: "POST",
        body: JSON.stringify({id:id}),
      });
      if (response?.status == 404) {
        // console.log("error occurs")
        throw new Error("Cannot fetch asset classes!");
      }
      const data = await response.json();
      
      return data?.data?.response as asset_class[];
    },
    
    refetchOnWindowFocus: false,
    retry: false,
    enabled: id ?  true:false
  });
};

export const useGetAssetTypesByClassId = (id:number | null) => {
  return useQuery({
    queryKey: ["asset_type_by_classId",id],
    queryFn: async (): Promise<asset_type[]> => {
      
      const response = await fetch(`/api/asset-class/getAssetTypesByClassId`, {
        method: "POST",
        body: JSON.stringify({id:id}),
      });
      if (response?.status == 404) {
        // console.log("error occurs")
        throw new Error("Cannot fetch asset classes!");
      }
      const data = await response.json();
      
      return data?.data?.response as asset_type[];
    },
    
    refetchOnWindowFocus: false,
    retry: false,
    enabled: id ?  true:false
  });
};
