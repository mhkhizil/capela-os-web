import AuthServerWithSuspense from "@/webpages/auth/AuthServer";

interface IAuthProps {
  searchParams: {
    device_uuid: string;
  };
}

export default function Page(props: IAuthProps) {
  const { searchParams } = props;

  return <AuthServerWithSuspense deviceUUID={searchParams.device_uuid} />;
}
