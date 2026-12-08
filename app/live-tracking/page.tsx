import { permanentRedirect } from "next/navigation";

// /live-tracking has been merged into the /transit hub — its unique live
// widgets (CNG rationing status, BMD river-port warning) now render on
// /transit via LiveTransitAlerts; metro live status was already in the hub.
export default function LiveTrackingRedirectPage() {
  permanentRedirect("/transit");
}
