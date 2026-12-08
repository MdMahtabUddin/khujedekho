import { permanentRedirect } from "next/navigation";

// The standalone health & vaccine detail route has been removed — the EPI
// vaccine schedule now lives in the /health_info hub's vaccine tab. The
// health_vaccine module code in GovServicesClient is untouched.
export default function GovServicesHealthVaccineRedirectPage() {
  permanentRedirect("/health_info");
}
