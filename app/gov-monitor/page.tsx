import { permanentRedirect } from "next/navigation";

// /gov-monitor has been merged into /gov-services-jobs — the identical
// GovOfficialMonitorHub (all 20 categories, 18 official sources) already
// renders inside the jobs tab of the government services portal.
export default function GovMonitorRedirectPage() {
  permanentRedirect("/gov-services-jobs");
}
