import { redirect } from "next/navigation";

/** Shopify store leads removed from admin — keep route for old bookmarks. */
export default function RemovedShopifyLeadsPage() {
  redirect("/admin/business-opportunities");
}
