interface IAuthorisedClientProps {
    deviceUUID: string;
}

import AuthenticatedLogin from "@/app/component/Authenticated/login";

export default function AuthorisedPageClient(props: IAuthorisedClientProps) {
    const { deviceUUID } = props;

    return <><AuthenticatedLogin uuid={deviceUUID || ""} /></>
}