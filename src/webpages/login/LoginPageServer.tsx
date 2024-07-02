import { Suspense } from 'react';

import LoginPageClient from './LoginPageClient';
import Loading from '@/webpages/shared/components/Loading';

interface IAuthServerProps {
    deviceUUID: string;
}

function LoginPage(props: IAuthServerProps) {
    const { deviceUUID } = props;

    return (
        <LoginPageClient
            deviceUUID={deviceUUID}
        />
    );
}

export default function LoginPageServer(props: IAuthServerProps) {
    return (
        <Suspense fallback={<Loading />}>
            <LoginPage {...props} />
        </Suspense>
    );
}