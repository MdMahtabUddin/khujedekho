import { permanentRedirect } from "next/navigation";

// The BRTA guide has moved to the gov-services-* route convention —
// it now lives at /gov-services-brta (the Kagojpotro BRTA module's
// standalone page). This stub keeps old /brta-guide links working.
export default function BrtaGuideRedirectPage() {
  permanentRedirect("/gov-services-brta");
}
