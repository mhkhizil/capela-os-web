'use client'
import { useQuery } from "@tanstack/react-query";
import { exchangePair, exchangeRateUpdate } from "../core/data/dto/exchangePairDto";





export const useGetAllExchangePair = (timezone:string) => {
  return useQuery({
    queryKey: ['exchangePair',timezone],
    queryFn: async ({queryKey}):Promise<exchangePair[]> => {
      const response = await fetch(`/api/exchangePair/getAllExchangePair/`, {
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
export const useGetSingleExchangePair = (id:string) => {
  return useQuery({
    queryKey: ['exchangePair',id],
    queryFn: async ({queryKey}):Promise<exchangePair> => {
      const response = await fetch(`/api/exchangePair/getSingleExchangePair/`, {
        method: "POST",
        body: JSON.stringify({ id:queryKey[1]}),
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange pair list!");
      }
      const data = await response.json();
            console.log("Hook"+data?.data,response);
            
      return data?.data?.response as exchangePair;
      
    },
    refetchOnWindowFocus: false,
    retry: false,
   enabled:true
  });
};

export const useGetAllExchangeRateUpdateList = () => {
  return useQuery({
    queryKey: ['exchangeRateUpdateList'],
    queryFn: async ({queryKey}):Promise<exchangeRateUpdate[]> => {
      const response = await fetch(`/api/exchangePair/capellaos/`, {
        method: "GET",
        // body: JSON.stringify({ timezone:queryKey[1]}),
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange pair list!");
      }
      const data = await response.json();
            console.log("Hook"+data);
            
      return data?.data?.response as exchangeRateUpdate[];
      
    },
    refetchOnWindowFocus: false,
    retry: false,
   enabled:true
  });
};
