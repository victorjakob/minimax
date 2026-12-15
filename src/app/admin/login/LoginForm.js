"use client";

import { useActionState } from "react";
import { sendSignInEmail, verifyCode } from "./actions";

const input =
  "mt-2 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-lg outline-none transition focus:border-brand-dark focus:ring-4 focus:ring-brand/15";
const button =
  "mt-6 w-full rounded-xl bg-brand-dark px-4 py-3 text-lg font-medium text-white transition hover:bg-brand-darker disabled:opacity-60";

function ErrorText({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-3 text-sm text-red-700">
      {children}
    </p>
  );
}

export default function LoginForm({ linkFailed }) {
  const [emailState, sendAction, sending] = useActionState(sendSignInEmail, {
    step: "email",
  });
  const [codeState, codeAction, verifying] = useActionState(verifyCode, null);

  if (emailState.step === "code") {
    return (
      <form action={codeAction}>
        <p className="text-lg leading-relaxed">
          Ef <strong>{emailState.email}</strong> hefur aðgang er póstur á
          leiðinni. Smelltu á hlekkinn í honum, eða sláðu inn kóðann hér:
        </p>
        <input type="hidden" name="email" value={emailState.email} />
        <label htmlFor="code" className="mt-6 block text-sm font-medium">
          Kóði úr póstinum
        </label>
        <input
          id="code"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          className={`${input} tracking-[0.4em]`}
          placeholder="123456"
        />
        <ErrorText>{codeState?.error}</ErrorText>
        <button className={button} disabled={verifying}>
          {verifying ? "Augnablik…" : "Skrá inn"}
        </button>
        <p className="text-main/60 mt-6 text-sm">
          Kom enginn póstur? Athugaðu ruslpóstinn, eða{" "}
          <a href="/admin/login" className="underline">
            reyndu aftur
          </a>
          .
        </p>
      </form>
    );
  }

  return (
    <form action={sendAction}>
      {linkFailed && (
        <p
          role="alert"
          className="mb-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          Hlekkurinn virkaði ekki eða er útrunninn. Fáðu nýjan hér fyrir neðan.
        </p>
      )}
      <label htmlFor="email" className="block text-sm font-medium">
        Netfang
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        autoFocus
        defaultValue={emailState.email}
        className={input}
        placeholder="nafn@minimax.is"
      />
      <ErrorText>{emailState.error}</ErrorText>
      <button className={button} disabled={sending}>
        {sending ? "Sendi…" : "Senda mér innskráningarpóst"}
      </button>
      <p className="text-main/60 mt-6 text-sm">
        Ekkert lykilorð. Við sendum þér hlekk í tölvupósti.
      </p>
    </form>
  );
}
