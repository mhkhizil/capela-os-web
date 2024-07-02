"use client";

import { RedirectType } from 'next/dist/client/components/redirect';
import { redirect } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function Home() {
  const searchParams = useSearchParams();
  const deviceUUID = searchParams.get("device_uuid");

  redirect(`/auth?deviceuuid=${deviceUUID}`, RedirectType.replace);
}
