"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/app/lib/supabase/server";

const emailSchema = z.email().max(200);

async function siteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL)
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host");
  const proto =
    h.get("x-forwarded-proto") ||
    (host?.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

// Step 1: email the admin a sign-in link (which also contains a code).
// The answer is the same whether or not the email is an admin, so the form
// doesn't reveal who has access.
export async function sendSignInEmail(_prev, formData) {
  const parsed = emailSchema.safeParse(
    String(formData.get("email") || "")
      .trim()
      .toLowerCase(),
  );
  if (!parsed.success)
    return { step: "email", error: "Sláðu inn gilt netfang." };
  const email = parsed.data;

  const supabase = await createClient();
  const { data: allowed, error: checkError } = await supabase.rpc(
    "minimax_is_admin_email",
    { p_email: email },
  );
  if (checkError) {
    console.error("Admin check failed:", checkError);
    return {
      step: "email",
      email,
      error: "Eitthvað fór úrskeiðis. Reyndu aftur eftir smá stund.",
    };
  }

  if (allowed) {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${await siteOrigin()}/auth/confirm?next=/admin`,
      },
    });
    if (error) {
      console.error("Sign-in email failed:", error);
      const tooMany = error.status === 429;
      return {
        step: "email",
        email,
        error: tooMany
          ? "Of margar tilraunir. Bíddu í eina mínútu og reyndu aftur."
          : "Ekki tókst að senda póstinn. Reyndu aftur eftir smá stund.",
      };
    }
  }

  return { step: "code", email };
}

// Step 2 (optional): type the code from the email instead of clicking the link.
// Handy when the email is opened on a phone but the admin works on a computer.
export async function verifyCode(_prev, formData) {
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const token = String(formData.get("code") || "").replace(/\s/g, "");
  if (!/^\d{6,10}$/.test(token))
    return { step: "code", email, error: "Kóðinn er tölur úr póstinum." };

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: "email",
  });
  if (error)
    return {
      step: "code",
      email,
      error: "Kóðinn passar ekki eða er útrunninn. Prófaðu aftur.",
    };

  redirect("/admin");
}
