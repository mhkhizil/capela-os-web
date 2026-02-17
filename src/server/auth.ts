// ========== AUTHENTICATION SECTION COMMENTED OUT ==========
// Uncomment this section to enable authentication

// import { AuthEndpoint, BaseUrl } from "@/app/core/constants/apiEndpoints";
// import { LoginProps } from "@/app/core/data/dto/authDto";
// import { AuthService } from "@/app/core/services/authService";

// import { AxiosError } from "axios";
// import {
//   DefaultSession,
//   NextAuthOptions,
//   User,
//   getServerSession,
// } from "next-auth";
// import jwt from "jsonwebtoken";
// import CredentialsProvider from "next-auth/providers/credentials";

// declare module "next-auth" {
//   interface Session extends DefaultSession {
//     user: {
//       id: string;
//       ssid: string;
//       uuid: string;
//       token: string;
//       // ...other properties
//     } & DefaultSession["user"];
//   }
// }

// const isTokenExpired = (expire_at: string): boolean => {
//   let expiredDate = new Date(expire_at);
//   const localDate = new Date();
//   let currentDate = new Date(
//     new Date(
//       localDate.getUTCFullYear(),
//       localDate.getUTCMonth(),
//       localDate.getUTCDate(),
//       localDate.getUTCHours(),
//       localDate.getUTCMinutes(),
//       localDate.getUTCSeconds(),
//       localDate.getUTCMilliseconds()
//     )
//   );
//   console.log("expire date:" + expiredDate);
//   console.log("current date:" + currentDate);
//   if (currentDate < expiredDate) {
//     return false;
//   }
//   return true;
// };

// const refreshToken = async (currentToken: string) => {
//   try {
//     console.log("current token is:" + JSON.stringify(currentToken));
//     const response = await fetch(`${BaseUrl}/${AuthEndpoint.refreshToken}`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${currentToken || ""}`,
//       },
//       method: "POST",
//     });
//     if (!response.ok) {
//       console.log("refresh token fail");
//       return currentToken;
//     }
//     const tokenData = await response.json();

//     console.log("-------------Refresh Token is:" + JSON.stringify(tokenData));
//     return tokenData;
//   } catch (e) {}
// };

// const capellaCredentailProvider = CredentialsProvider({
//   name: "Credentials",
//   async authorize(credentials, req) {
//     try {
//       const authService = new AuthService();
//       const loginProps: LoginProps = {
//         device_uuid: credentials?.device_uuid || "",
//         ssid: credentials?.ssid || "",
//         password: credentials?.password || "",
//       };
//       const response = await authService.Login(loginProps);

//       if (response instanceof AxiosError) {
//         return null;
//       } else if (response == null) {
//         return null;
//       } else {
//         const user = {
//           id: credentials?.ssid || "",
//           uuid: credentials?.device_uuid || "",
//           ssid: credentials?.ssid || "",
//           token: response?.access_token || "",
//         };
//         // console.log("-------token in auth:"+response?.access_token)
//         return user;
//       }
//     } catch (e) {
//       return null;
//     }
//   },
//   credentials: {
//     device_uuid: { label: "device_uuid", type: "text" },
//     ssid: { label: "ssid", type: "text" },
//     password: { label: "Password", type: "password" },
//   },
// });

// export const authOptions: NextAuthOptions = {
//   secret: process.env.NEXTAUTH_SECRET,
//   providers: [capellaCredentailProvider],
//   session: {
//     strategy: "jwt",
//   },
//   callbacks: {
//     async session({ session, user, token }: any) {
//       session.user = token.user;
//       // console.log("session user data:" + JSON.stringify(session));
//       return session;
//     },
//     async jwt({ token, user }: { token: any; user: any }) {
//       // if (token?.user?.token) {
//       //   const decodedToken: any = jwt.decode(token?.user?.token);
//       //   console.log(decodedToken?.expire_at);
//       //   if (isTokenExpired(decodedToken?.expire_at)) {
//       //     console.log("token is expired")
//       //     const refreshedToken = await refreshToken(token?.user?.token);
//       //     return token={
//       //       ...token,
//       //       user: {
//       //         ...token?.user,
//       //         token: refreshedToken,
//       //       },
//       //     };
//       //   }
//       //   else{
//       //     console.log("token is still valid")
//       //   }
//       // }

//       // const refreshedToken = await refreshToken(token?.user?.token);
//       // console.log("token refreh complete:"+refreshedToken)
//       // return token={
//       //   ...token,
//       //   user: {
//       //     ...token?.user,
//       //     token: refreshedToken,
//       //   },
//       // };

//       user && (token.user = user);
//       // console.log("jwt user data:" + JSON.stringify(token.user));
//       return token;
//     },
//   },
//   pages: {
//     signIn: "/Authentication/Authenticated",
//   },
// };
// export const getServerAuthSession = () => getServerSession(authOptions);

// ========== END OF COMMENTED AUTH SECTION ==========

// Minimal exports to prevent build errors
import { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [],
};

export const getServerAuthSession = () => null;
