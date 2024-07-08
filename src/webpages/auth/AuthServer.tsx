import { Suspense } from 'react';

import AuthClient from './AuthClient';
import { TerminalService } from "@/app/core/services/terminalService";
import Loading from '@/webpages/shared/components/Loading';

interface IAuthServerProps {
    deviceUUID: string;
}

async function AuthServer(props: IAuthServerProps) {
    const { deviceUUID } = props;

    const terminalService = new TerminalService();
    const terminalDTO = await terminalService.getTerminalStatus(deviceUUID);

    return (
        <AuthClient
            isAuthorised={terminalDTO.isAuthorized}
            deviceUUID={deviceUUID}
        />
    );
}

export default function AuthServerWithSuspense(props: IAuthServerProps) {
    return (
        <Suspense fallback={<Loading />}>
            <AuthServer {...props} />
        </Suspense>
    );
}