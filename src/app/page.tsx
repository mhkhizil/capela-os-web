import { redirect } from "next/navigation";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";

 
export default function Home() {
 console.log(getDeviceUUID());
 
 
  redirect("/Authentication/Authenticated");
}
