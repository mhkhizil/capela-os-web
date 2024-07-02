"use client";

import AuthenticatedLogin from "@/app/component/Authenticated/login";

interface IAuthClientProps {
    deviceUUID: string;
}

export default function LoginPageClient(props: IAuthClientProps) {
    const { deviceUUID } = props;

    return (
        <>
            <AuthenticatedLogin uuid={deviceUUID || ""} />
        </>
    );
}