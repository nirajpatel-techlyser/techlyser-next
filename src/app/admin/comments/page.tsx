import { redirect } from "next/navigation";

/** Admin comments moderation removed — comments stay on public blog posts only. */
export default function RemovedAdminCommentsPage() {
  redirect("/admin/blogs");
}
