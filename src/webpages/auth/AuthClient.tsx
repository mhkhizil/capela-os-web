"use client";

import { RedirectType } from 'next/dist/client/components/redirect';
import { redirect } from 'next/navigation';
import { useSearchParams } from "next/navigation";

import { TerminalService } from "@/app/core/services/terminalService";
import AuthorisedPageClient from './authorised-page/AuthorisedPageClient';

function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export default async function AuthClient() {
    const searchParams = useSearchParams();
    let redirectPath = "/Authentication/Unauthenticated";

    const deviceUUID = searchParams.get("device_uuid");
    if (!deviceUUID) {
        // TODO: return the React Component instead of redirect
        // TODO: in this case return error saying the device uuid is invalid
        redirect(`${redirectPath}?device_uuid=${deviceUUID}`, RedirectType.replace);
    }

    const terminalService = new TerminalService();
    const terminalDTO = await terminalService.getTerminalStatus(deviceUUID)

    // await sleep(5 * 1000);

    console.log(terminalDTO);

    if (terminalDTO.isAuthorized) {
        return <AuthorisedPageClient deviceUUID={deviceUUID} />
    }
    // TODO: has to handel the pending case 
    else {
        // TODO: return the React Component instead of redirect
        redirect(`/Authentication/Unauthenticated?device_uuid=${deviceUUID}`, RedirectType.replace);
    }

    return <></>;
}