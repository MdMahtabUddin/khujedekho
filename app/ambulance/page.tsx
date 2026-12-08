import { permanentRedirect } from "next/navigation";

// /ambulance has been merged into the /health_info hub (ShasthoBondhu) — the
// full ambulance directory (all units, search, verified dispatchers, fare
// matrix) now lives in the hub's "অ্যাম্বুলেন্স ও জরুরি" tab.
export default function AmbulanceRedirectPage() {
  permanentRedirect("/health_info");
}
