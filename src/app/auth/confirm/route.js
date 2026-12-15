import { NextResponse } from "next/server";
import { createClient } from "@/app/lib/supabase/server";

// Where the sign-in link in the email lands. Supports both link styles Supabase can send:
// ?token_hash=…&type=email (works on any device) and ?code=… (same browser only).
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const next = searchParams.get("next");
  const safeNext = next && next.startsWith("/admin") ? next : "/admin";

  const supabase = await createClient();
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const code = searchParams.get("code");

  let error = null;
  if (tokenHash && type) {
    ({ error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type,
    }));
  } else if (code) {
    ({ error } = await supabase.auth.exchangeCodeForSession(code));
  } else {
    error = new Error("Missing token");
  }

  if (error) {
    console.error("Sign-in link failed:", error.message);
    return NextResponse.redirect(`${origin}/admin/login?error=link`);
  }
  return NextResponse.redirect(`${origin}${safeNext}`);
}
