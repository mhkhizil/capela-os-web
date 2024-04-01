import { useQuery } from "@tanstack/react-query";
import { TerminalDetails } from "../core/data/dto/terminalDto";
import { TransformJson } from "../util/jsonTransformer";

export const useTerminalDetails = () => {
  return useQuery({
    queryKey: [],
    queryFn: async () => {
      const response = await fetch(`/api/terminal/details`, {
        method: "get",
      });
      if (response?.status == 404) {
        throw new Error("Cannot fetch terminal details!");
      }
      const data = await response.json();

      return TransformJson(data) as TerminalDetails | null;
    },
    refetchOnWindowFocus: false,
    retry: false,
  });
};
