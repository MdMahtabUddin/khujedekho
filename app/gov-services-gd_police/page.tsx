import { permanentRedirect } from "next/navigation";

// The standalone online-GD detail route has been removed — the module's
// content already lives on /gov-services-police-services (both render the same
// lib/policeServicesData datasets), and its one extra detail (the GD
// tracking number issued on submission) has been merged into the
// "অনলাইন জিডি" tab there. The gd_police module code in
// GovServicesClient is untouched.
export default function GovServicesGdPoliceRedirectPage() {
  permanentRedirect("/gov-services-police-services#online-gd");
}
