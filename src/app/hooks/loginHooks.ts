import { useMutation } from "@tanstack/react-query";
import { LoginProps, LoginSuceesResponse } from "../core/data/dto/authDto";
import { AxiosError } from "axios";
import { signIn } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";

export const useLogIn = () => {
   const router = useRouter();
  return useMutation({
    mutationFn: async (loginProps: LoginProps) => {
      // const response = await fetch(`/api/auth/capalleaos/login`, {
      //   method: "POST",
      //   body: JSON.stringify({ ...loginProps }),
      // });
      // console.log(response?.status);
      // if (response?.status == 401) {
      //   throw new Error("User not authorized");
      // }
      // const data = await response.json();
      // return TransformJson(data) as LoginSuceesResponse | null;
      const res = await signIn("credentials", {
        device_uuid: loginProps.device_uuid,
        ssid: loginProps.ssid,
        password: loginProps.password,

        redirect: false,
      });
      // console.log("res data:" + JSON.stringify(res));
      return res;
    },
    onError: (error) => {
      const axiosError = error as AxiosError;
      // console.log(axiosError.response?.status);
    },
    onSettled(data, error, variables, context) {
      if (error) alert(error?.message);
    },
    onSuccess: async(data,variables) => {
      if (data?.status != 200) {
        alert("login fail, invalid credentials");
        const response=await fetch("/api/terminal/details",{
          method:"GET",
          
        })
        const data=await response.json()
        alert(JSON.stringify(data))
      } 
      // else router.push("/Dashboard");
    },
    retry: false,
  });
};
