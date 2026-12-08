import { permanentRedirect } from "next/navigation";

// /hospitals has been merged into the /health_info hub (ShasthoBondhu) — the full
// hospital directory now lives in the hub's "হাসপাতাল তালিকা" tab.
export default function HospitalsRedirectPage() {
  permanentRedirect("/health_info");
}
