import { RedirectType } from "next/dist/client/components/redirect";
import { redirect } from "next/navigation";

export default function Home() {
  // Authentication disabled - redirecting directly to dashboard
  redirect(`/Dashboard/Exchange/ExchangeList`, RedirectType.replace);
  
  // Uncomment below to enable authentication
  // redirect(`/auth`, RedirectType.replace);
}
