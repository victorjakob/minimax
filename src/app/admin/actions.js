"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getAdmin, requireAdmin } from "@/app/lib/auth";
import { createClient } from "@/app/lib/supabase/server";
import { CONTENT_KEYS } from "@/app/lib/content/defaults";
import { CONTENT_SCHEMAS } from "@/app/lib/content/schema";
import { CONTENT_TAG, contentTag, getContent } from "@/app/lib/content";

// Saves one area of the site. The data is checked here, written as the signed-in admin
// (so the database's own rules apply too), recorded in the history, and the public
// pages that show it are refreshed right away.
export async function saveContent(key, data) {
  await requireAdmin();
  if (!CONTENT_KEYS.includes(key)) return { ok: false, error: "Óþekkt svæði." };

  const parsed = CONTENT_SCHEMAS[key].safeParse(data);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Sumt þarf að laga áður en hægt er að vista.",
      issues: parsed.error.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("minimax_content")
    .upsert({ key, data: parsed.data }, { onConflict: "key" });
  if (error) {
    console.error(`Saving "${key}" failed:`, error);
    return { ok: false, error: "Ekki tókst að vista. Reyndu aftur." };
  }

  revalidateTag(contentTag(key));
  if (key === "settings") revalidateTag(CONTENT_TAG);
  return { ok: true, data: parsed.data };
}

// What the on-page editor needs: who is signed in and the content behind every page.
// Returns null for anyone who isn't an admin, so the editor never appears for them.
export async function getEditorState() {
  const admin = await getAdmin();
  if (!admin) return null;
  const entries = await Promise.all(
    CONTENT_KEYS.map(async (k) => [k, await getContent(k)]),
  );
  return { email: admin.email, content: Object.fromEntries(entries) };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
