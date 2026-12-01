import { redirect } from "next/navigation";

/** Social history removed from admin. */
export default function RemovedSocialHistoryPage() {
  redirect("/admin/social/accounts");
}
