import { redirect } from "next/navigation";
import { getDeviceUUID } from "./util/getDeviceUUIdBasedOnSystem";


export default function Home() {
  const deviceUUID = getDeviceUUID();
  console.log(deviceUUID);

  redirect("/Authentication/Unauthenticated");
}
