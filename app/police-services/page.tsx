import { permanentRedirect } from "next/navigation";

// Police services have moved to the gov-services-* route convention —
// the page now lives at /gov-services-police-services. This stub
// keeps old /police-services links working.
export default function PoliceServicesRedirectPage() {
  permanentRedirect("/gov-services-police-services");
}
