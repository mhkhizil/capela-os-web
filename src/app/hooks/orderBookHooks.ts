import { useMutation, useQuery } from "@tanstack/react-query";
import { OrderBooksRateUpdateResponseSchema, createExchangeRateSchema } from "../core/data/dto/orderBookDto";
import { useRouter } from "next/navigation";

export const useGetBidAndAskList = (id: number) => {
  return useQuery({
    queryKey: ["bidAndAsk", id],
    queryFn: async ({
      queryKey,
    }): Promise<OrderBooksRateUpdateResponseSchema> => {
        
      const response = await fetch(`/api/orderBooks/getBidAndAskList`, {
        method: "POST",
        body: JSON.stringify({ id: queryKey[1] }),
      });
      

      if (response?.status == 404) {
        throw new Error("Cannot fetch ask and bid data");
      }
      const data = await response.json();

      return data?.data?.response as OrderBooksRateUpdateResponseSchema;
    },
    refetchOnWindowFocus: false,
    retry: false,
  });
};

export const useCreateExchangeRate=()=>{
  const rotuer=useRouter()
  return useMutation({
    mutationKey:["createExchangeRate"],
    mutationFn:async(createData:createExchangeRateSchema)=>{
      const response = await fetch(`/api/orderBooks/createExchangeRate`, {
        method: "POST",
        body:JSON.stringify(createData),
      });
      

      if (response?.status == 404) {
        throw new Error("Cannot fetch ask and bid data");
      }
      const data = await response.json();

      return data?.data?.response as any;
    },
    onSettled:()=>{
      // rotuer.push(`/Dashboard/Exchange/RateUpdate/Table`)
    }
  })
}
