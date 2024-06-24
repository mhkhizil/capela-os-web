import AuthenticatedLogin from "@/app/component/Authenticated/login"
import { getDeviceUUID } from "@/app/util/getDeviceUUIdBasedOnSystem"


const AuthenticationPage = () => {
  const uuid=getDeviceUUID()
  return (
    <>
      <AuthenticatedLogin uuid={uuid}/>
    </>
  )
}

export default AuthenticationPage
