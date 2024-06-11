export function getDeviceTimeZone(){
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
}