import AuthServerWithSuspense from "@/webpages/auth/AuthServer";


interface IAuthProps {
  searchParams: {
    deviceuuid: string;
  }
}

export default function Page(props: IAuthProps) {
  const { searchParams } = props;

  return <AuthServerWithSuspense deviceUUID={searchParams.deviceuuid} />;
}