'use client'

import AuthenticatedLogin from "@/app/component/Authenticated/login"
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem"
import { useSearchParams } from "next/navigation";


const AuthenticationPage = () => {
  const searchParams = useSearchParams();
  const deviceUuid = searchParams.get('device_uuid');
  // const uuid=getDeviceUUID()
  return (
    <>
      <AuthenticatedLogin uuid={deviceUuid || ""}/>
    </>
  )
}

export default AuthenticationPage
