import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { TerminalDetails } from "../core/data/dto/terminalDto";
import { TransformJson } from "../util/jsonTransformer";
import { SsidDetails } from "../core/data/dto/ssidDto";
import { LoginProps, LoginSuceesResponse } from "../core/data/dto/authDto";
import { json } from "stream/consumers";

export const useLogIn = () => {
  return useMutation({
    
    mutationFn: async (loginProps:LoginProps) => {
      const response = await fetch(`/api/auth/capalleaos/login`, {
        method: "POST",
        body:JSON.stringify({...loginProps})
        
      });
      if (response?.status == 404) {
        throw new Error("Cannot Login");
      }
      const data = await response.json();

      return TransformJson(data) as LoginSuceesResponse | null;
    },

    retry: false,
  },);
};
