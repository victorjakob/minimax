import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";

// The signed-in admin, or null. Checks the session with Supabase (not just the cookie)
// and that the email is still on the admin list.
export const getAdmin = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  // Row-level security only shows an admin their own row, so any row means "admin".
  const { data: rows, error } = await supabase
    .from("minimax_admins")
    .select("email")
    .limit(1);
  if (error || !rows?.length) return null;
  return { id: user.id, email: user.email };
});

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
