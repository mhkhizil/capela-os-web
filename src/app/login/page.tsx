import LoginPageServer from "@/webpages/login/LoginPageServer";

interface IAuthProps {
  searchParams: {
    device_uuid: string;
  };
}

export default function LoginPage(props: IAuthProps) {
  const { searchParams } = props;

  return <LoginPageServer deviceUUID={searchParams.device_uuid} />;
}
