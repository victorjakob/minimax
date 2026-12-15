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
  const { data: isAdmin, error } = await supabase.rpc("minimax_is_admin");
  if (error || !isAdmin) return null;
  return { id: user.id, email: user.email };
});

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
