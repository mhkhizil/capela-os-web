import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { TerminalDetails } from "../core/data/dto/terminalDto";
import { TransformJson } from "../util/jsonTransformer";
import { SsidDetails } from "../core/data/dto/ssidDto";
import { LoginProps, LoginSuceesResponse } from "../core/data/dto/authDto";
import { json } from "stream/consumers";
import { AxiosError } from "axios";

export const useLogIn = () => {
  return useMutation({
    mutationFn: async (loginProps: LoginProps) => {
      const response = await fetch(`/api/auth/capalleaos/login`, {
        method: "POST",
        body: JSON.stringify({ ...loginProps }),
      });
      console.log(response?.status);
      if (response?.status == 401) {
        throw new Error("User not authorized");
      }
      const data = await response.json();

      return TransformJson(data) as LoginSuceesResponse | null;
    },
    onError: (error) => {
      const axiosError = error as AxiosError;
      console.log(axiosError.response?.status);
    },
    onSettled(data, error, variables, context) {
      if (error) alert(error?.message);
    },
    onSuccess: (data) => {
      alert("Login success:" + data);
    },
    retry: false,
  });
};
