import { Suspense } from 'react';

import AuthClient from './AuthClient';
import Loading from '@/webpages/shared/components/Loading';

async function AuthServer() {
    return <AuthClient />
}

export default function AuthServerWithSuspense() {
    return (
        <Suspense fallback={<Loading />}>
            <AuthServer />
        </Suspense>
    );
}