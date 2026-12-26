import type { Metadata } from "next";
import { authConfigured } from "@/lib/auth";
import LoginForm from "../LoginForm";
import { AdminHero, Notice } from "../ui";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <>
      <AdminHero title="Sign in" />
      <section className="mx-auto max-w-md px-6 py-14">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          {authConfigured() ? (
            <LoginForm />
          ) : (
            <Notice>
              Admin login isn&apos;t set up yet. Add ADMIN_USERNAME, ADMIN_PASSWORD_HASH and SESSION_SECRET to the environment variables (see .env.example).
            </Notice>
          )}
        </div>
      </section>
    </>
  );
}
