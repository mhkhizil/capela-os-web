'use client'

import { redirect, useSearchParams } from "next/navigation";
import { TerminalService } from "../core/services/terminalService";

export default async function TerminalAuth() {
    const searchParams = useSearchParams();
    const terminalService = new TerminalService();

    let redirectPath = "/Authentication/Unauthenticated";

    const deviceUuid = searchParams.get('device_uuid');

    if (!deviceUuid) {
        redirectPath = "/Authentication/Unauthenticated";
        redirect(redirectPath);
    }

    try {
        const terminal = await terminalService.getTerminalStatus(deviceUuid);

        console.log("---->data form Entry page:" + JSON.stringify(terminal) + "\n");
        if (terminal.isAuthorized) {
            redirectPath = "/Authentication/Authenticated";
        } else if (terminal.status == "Pending") {
            redirectPath = "/Authentication/Unauthenticated/OnboardingMessage/2";
        } else {
            redirectPath = "/Authentication/Unauthenticated";
        }

    } catch (error) {
        const e = error as Error;
        console.log("error:" + e.message + "\n" + e.cause);
        redirectPath = "/Authentication/Unauthenticated";
    } finally {
        redirect(redirectPath);
    }
}
