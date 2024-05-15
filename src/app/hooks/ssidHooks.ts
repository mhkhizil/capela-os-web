import { useQuery } from "@tanstack/react-query";
import { TerminalDetails } from "../core/data/dto/terminalDto";
import { TransformJson } from "../util/jsonTransformer";
import { SsidDetails } from "../core/data/dto/ssidDto";

export const useSsidDetails = (ssid:String, fetchEnabled:boolean) => {
  return useQuery({
    queryKey: ['ssid',ssid],
    queryFn: async ({queryKey}) => {
      const response = await fetch(`/api/ssid/details`, {
        method: "POST",
        body: JSON.stringify({ ssid:queryKey[1]}),
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch ssid details!");
      }
      const data = await response.json();

      return TransformJson(data) as SsidDetails | null;
    },
    refetchOnWindowFocus: false,
    retry: false,
    enabled: fetchEnabled
  });
};
