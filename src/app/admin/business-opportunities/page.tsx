import { redirect } from "next/navigation";

/** Default Business opportunities landing = Discover. */
export default function BusinessOpportunitiesOverviewPage() {
  redirect("/admin/business-opportunities/discover");
}
