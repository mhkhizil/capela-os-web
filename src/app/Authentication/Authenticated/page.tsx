import AuthenticatedLogin from "@/app/component/Authenticated/login";
import Loading from "@/webpages/shared/components/Loading";
import { Suspense } from "react";

interface IAuthProps {
  searchParams: {
    deviceuuid: string;
  };
}
function AuthenticationPage(props: IAuthProps) {
  const { searchParams } = props;

  return (
    <>
      <AuthenticatedLogin uuid={searchParams.deviceuuid || ""} />
    </>
  );
}

const SuspendAuthenticationPage = (props: IAuthProps) => {
  return (
    <Suspense fallback={<Loading/>}>
      <AuthenticationPage {...props} />
    </Suspense>
  );
};

export default SuspendAuthenticationPage;
