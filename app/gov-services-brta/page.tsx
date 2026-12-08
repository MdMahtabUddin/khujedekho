import { permanentRedirect } from "next/navigation";

// The standalone BRTA detail route has been removed — BRTA guidance now
// lives on the dedicated /brta-guide page. The BRTA module itself keeps
// working inside the /gov_services hub switcher.
export default function GovServicesBrtaRedirectPage() {
  permanentRedirect("/brta-guide");
}
