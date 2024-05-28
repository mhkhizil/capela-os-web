'use client'
import { useQuery } from "@tanstack/react-query";
import { exchangePair } from "../core/data/dto/exchangePairDto";





export const useGetAllExchangePair = (timezone:string) => {
  return useQuery({
    queryKey: ['exchangePair',timezone],
    queryFn: async ({queryKey}):Promise<exchangePair[]> => {
      const response = await fetch(`/api/exchangePair/`, {
        method: "POST",
        body: JSON.stringify({ timezone:queryKey[1]}),
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange pair list!");
      }
      const data = await response.json();
            console.log("Hook"+data);
            
      return data?.data?.response as exchangePair[];
      
    },
    refetchOnWindowFocus: false,
    retry: false,
   enabled:true
  });
};
