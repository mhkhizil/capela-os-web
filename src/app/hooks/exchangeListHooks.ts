'use client'
import { useQuery } from "@tanstack/react-query";
import { exchangePair, exchangeRateUpdate } from "../core/data/dto/exchangePairDto";
import { exchangeList } from "../core/data/dto/exchangeListDto";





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
            console.log("Hook"+data);
            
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
