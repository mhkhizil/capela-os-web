'use client'
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { exchangePair, exchangeRateUpdate, exchangeUpdateData } from "../core/data/dto/exchangePairDto";
import { stringify } from "querystring";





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
            // console.log("Hook"+data);
            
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
            // console.log("Hook"+data?.data,response);
            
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
      try{
        const response = await fetch(`/api/exchangePair/capellaos/`, {
          method: "GET",
          // body: JSON.stringify({ timezone:queryKey[1]}),
          
        });
        if (!response?.ok) {
          throw new Error("Cannot fetch exchange pair list!");
        }
        const data = await response.json();
              // console.log("Hook"+data);
              
        return data?.data?.response as exchangeRateUpdate[];
      }catch(e){
        throw new Error("fetch error")
      }
      
    },
    refetchOnWindowFocus: false,
    retry: false,
   enabled:true
  });
};
export const useUpdateExchangePair = () => {
  const queryClient = useQueryClient();

  return useMutation(
    {
      mutationFn: async (updateData: { id: string; data: exchangeUpdateData }) => {
        
        const response = await fetch(`/api/exchangePair/updateExchangePair/`, {
          method: "POST",
          body: JSON.stringify(updateData),
        });
  
        if (!response.ok) {
          throw new Error("Failed to update exchange pair!");
        }
  
        const updatedData = await response.json();
        return updatedData?.data?.response as exchangePair;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["exchangePair"],
          refetchType: "active",
        });
      },
    }
  
  );
};
export const useCreateExchangePair = () => {
  const queryClient = useQueryClient();

  return useMutation(
    {
      mutationFn: async (createData:  exchangeUpdateData ) => {
        
        const response = await fetch(`/api/exchangePair/createExchangePair/`, {
          method: "POST",
          body: JSON.stringify(createData),
        });
        // console.log(response);
        
  
        if (!response.ok) {
          throw new Error("Failed to create exchange pair!");
        }
  
        const createdData = await response.json();
        return createdData?.data?.response as exchangePair;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["exchangePair"]
          
        });
      },
    }
  
  );
};
