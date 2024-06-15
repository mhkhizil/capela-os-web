'use client'
import { useMutation, useQuery } from "@tanstack/react-query";

import { TransformJson } from "../util/jsonTransformer";
import { exchangeSecurity, exchangeSecurityCreateSchema } from "../core/data/dto/assetDto";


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
      console.log(queryKey[1]);
      
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange security asset!");
      }
      const data = await response.json();
            console.log(data);
            
      return data?.data?.response as exchangeSecurity;
      
    },
    refetchOnWindowFocus: false,
    retry: false,
    
  });
};

export const useUpdateAsset = () => {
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
            console.log(data);
            
      return data?.data?.response as exchangeSecurity;
      
    },
    
    retry: false,
    
  });
};

export const UseCreateUpdateAsset = () => {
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
            console.log(data);
            
      return data?.data?.response as exchangeSecurity;
      
    },
    
    retry: false,
    
  });
};
