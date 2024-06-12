'use client'
import { useQuery } from "@tanstack/react-query";

import { TransformJson } from "../util/jsonTransformer";
import { exchangeSecurity } from "../core/data/dto/assetDto";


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
export const useGetAsset = (assetId:string) => {
  return useQuery({
    queryKey: ['exchangeSecurity',assetId],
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
