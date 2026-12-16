"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Editor = dynamic(() => import("./Editor"), { ssr: false });

// Visitors never download the editor: it only loads when a Supabase login cookie is
// present, and then the server confirms the person is an admin before it shows anything.
export default function EditorGate() {
  const [maybeAdmin, setMaybeAdmin] = useState(false);
  useEffect(() => {
    setMaybeAdmin(/(^|;\s*)sb-[^=]+-auth-token/.test(document.cookie));
  }, []);
  return maybeAdmin ? <Editor /> : null;
}
