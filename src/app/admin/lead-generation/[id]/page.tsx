import { redirect } from "next/navigation";

/** Shopify store lead detail removed from admin. */
export default function RemovedShopifyLeadDetailPage() {
  redirect("/admin/business-opportunities");
}
