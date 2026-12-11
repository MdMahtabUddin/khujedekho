import { permanentRedirect } from "next/navigation";

// লঞ্চ শিডিউল পেজটি transit-* রুট কনভেনশনে সরেছে — এখন /transit-launches।
// এই stub পুরনো /launches লিংকগুলোকে 308 redirect দিয়ে নতুন ঠিকানায় পাঠায়,
// query string (?tab=... ইত্যাদি) সহ।
export default async function LaunchesRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value !== undefined) {
      params.set(key, value);
    }
  }
  const query = params.toString();
  permanentRedirect(query ? `/transit-launches?${query}` : "/transit-launches");
}
