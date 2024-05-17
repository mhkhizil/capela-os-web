import { BaseUrl } from "@/app/core/constants/apiEndpoints";
import { LoginProps } from "@/app/core/data/dto/authDto";
import { AuthService } from "@/app/core/services/authService";
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem";
import { AxiosError } from "axios";
import {
  DefaultSession,
  NextAuthOptions,
  User,
  getServerSession,
} from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      ssid: string;
      uuid: string;
      token:string
      // ...other properties
      
    } & DefaultSession["user"];
  }

  
}

const refreshToken=async(currentToken:string)=>{
  try{
    const response=await fetch(`${BaseUrl}`)
  }catch(e){

  }
}

const capellaCredentailProvider = CredentialsProvider({
  name: "Credentials",
  async authorize(credentials, req) {
    try {
      const authService = new AuthService();
      const loginProps: LoginProps = {
        device_uuid: getDeviceUUID(),
        ssid: credentials?.ssid || "",
        password: credentials?.password || "",
      };
      const response = await authService.Login(loginProps);

      if (response instanceof AxiosError) {
        return null;
      } else if (response == null) {
        return null;
      } else {
        const user = {
          id: credentials?.ssid || "",
          uuid: getDeviceUUID(),
          ssid: credentials?.ssid || "",
          token: response?.access_token || "",
        };
        // console.log("-------token in auth:"+response?.access_token)
        return user;
      }
    } catch (e) {
      return null;
    }
  },
  credentials: {
    device_uuid: { label: "device_uuid", type: "text" },
    ssid: { label: "ssid", type: "text" },
    password: { label: "Password", type: "password" },
  },
});

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [capellaCredentailProvider],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, user, token }: any) {
      session.user = token.user;
      // console.log("session user data:" + JSON.stringify(session));
      return session;
    },
    async jwt({ token, user }) {
      user && (token.user = user);
      // console.log("jwt user data:" + JSON.stringify(token.user));
      return token;
    },
  },
  pages: {
    signIn: "/Authentication/Authenticated",
  },
};
export const getServerAuthSession = () => getServerSession(authOptions);
