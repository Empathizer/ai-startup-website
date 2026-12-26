"use client";

import { useActionState } from "react";
import { login, type FormState } from "./actions";
import { Notice } from "./ui";

const field = "mt-1.5 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20";

export default function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  return (
    <form action={action} className="space-y-5">
      {state.error && <Notice tone="error">{state.error}</Notice>}
      <label className="block text-sm font-semibold text-navy">
        Username
        <input name="username" autoComplete="username" required className={field} />
      </label>
      <label className="block text-sm font-semibold text-navy">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      <button type="submit" disabled={pending} className="btn-primary w-full py-3 disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
