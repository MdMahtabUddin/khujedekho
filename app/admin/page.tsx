// app/admin/page.tsx - Redirect legacy /admin to /sentu
import { redirect } from "next/navigation";

export default function AdminLegacyRedirectPage() {
  redirect("/sentu");
}
