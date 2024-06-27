'use client'
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { exchangePair, exchangeRateUpdate } from "../core/data/dto/exchangePairDto";
import { exchangeList, exchangePairListUpdateData } from "../core/data/dto/exchangeListDto";





export const useGetAllExchangeList = () => {
  return useQuery({
    queryKey: ['exchangeList'],
    queryFn: async ():Promise<exchangeList[]> => {
      const response = await fetch(`/api/exchangeList/getAllExchangeList`, {
        method: "GET",
        
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange  list!");
      }
      const data = await response.json();
            // console.log("Hook"+data);
            
      return data?.data?.response as exchangeList[];
      
    },
    refetchOnWindowFocus: false,
    retry: false,
   enabled:true
  });
};
export const useGetSingleExchangeList = (id:string) => {
  return useQuery({
    queryKey: ['exchangeList',id],
    queryFn: async ({queryKey}):Promise<exchangeList> => {
      const response = await fetch(`/api/exchangeList/getSingleExchangeList`, {
        method: "POST",
        body: JSON.stringify({ id:queryKey[1]}),
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch exchange  list!");
      }
      const data = await response.json();
            console.log("Hook"+data);
            
      return data?.data?.response as exchangeList;
      
    },
    refetchOnWindowFocus: false,
    retry: false,
   enabled:true
  });
};
export const useUpdateExchangePairList = () => {
  const queryClient = useQueryClient();

  return useMutation(
    {
      mutationFn: async (updateData: { id: string; data: exchangePairListUpdateData }) => {
        
        const response = await fetch(`/api/exchangeList/updateExchangeList/`, {
          method: "POST",
          body: JSON.stringify(updateData),
        });
  
        if (!response.ok) {
          throw new Error("Failed to update exchange pair list!");
        }
  
        const updatedData = await response.json();
        return updatedData?.data?.response as exchangeList;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["exchangeList"],
          refetchType: "active",
        });
      },
    }
  
  );
};
// export const useGetAllExchangeRateUpdateList = () => {
//   return useQuery({
//     queryKey: ['exchangeRateUpdateList'],
//     queryFn: async ({queryKey}):Promise<exchangeRateUpdate[]> => {
//       const response = await fetch(`/api/exchangePair/capellaos/`, {
//         method: "GET",
//         // body: JSON.stringify({ timezone:queryKey[1]}),
        
//       });
//       if (response?.status == 404) {
//         throw new Error("Cannot fetch exchange pair list!");
//       }
//       const data = await response.json();
//             console.log("Hook"+data);
            
//       return data?.data?.response as exchangeRateUpdate[];
      
//     },
//     refetchOnWindowFocus: false,
//     retry: false,
//    enabled:true
//   });
// };
