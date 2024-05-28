'use client'
import { useQuery } from "@tanstack/react-query";
import { exchangePair } from "../core/data/dto/exchangePairDto";





export const useGetAllExchangePair = () => {
  return useQuery({
    queryKey: ['exchangePair'],
    queryFn: async ():Promise<exchangePair[]> => {
      const response = await fetch(`/api/exchangePair`, {
        method: "GET",
        
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange pair list!");
      }
      const data = await response.json();
            
      return data?.data?.response as exchangePair[];
      
    },
    refetchOnWindowFocus: false,
    retry: false,
    
  });
};
