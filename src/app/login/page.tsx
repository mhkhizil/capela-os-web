import LoginPageServer from "@/webpages/login/LoginPageServer";

interface IAuthProps {
  searchParams: {
    deviceuuid: string;
  };
}

export default function LoginPage(props: IAuthProps) {
  const { searchParams } = props;

  return <LoginPageServer deviceUUID={searchParams.deviceuuid} />;
}
