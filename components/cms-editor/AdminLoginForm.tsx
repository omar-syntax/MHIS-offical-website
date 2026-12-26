"use client";

import { useState, type FormEvent } from "react";
import { FirebaseError } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirebaseClientApp } from "@/lib/firebase/client";

export function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const app = getFirebaseClientApp();
      if (!app) throw new Error("Firebase client config is incomplete.");
      const auth = getAuth(app);
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const idToken = await credential.user.getIdToken(true);

      const response = await fetch("/api/cms/session/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: { message?: string } };
        throw new Error(body.error?.message ?? "Login failed.");
      }

      window.location.assign("/admin/");
    } catch (cause) {
      const message = cause instanceof FirebaseError ? cause.message : cause instanceof Error ? cause.message : "Login failed.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-[#355050]" htmlFor="cms-email">Email</label>
        <input
          id="cms-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm outline-none focus:border-[#1f5f5e]"
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-[#355050]" htmlFor="cms-password">Password</label>
        <input
          id="cms-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-md border border-[#ccd8d7] bg-white px-3 py-2 text-sm outline-none focus:border-[#1f5f5e]"
          required
        />
      </div>

      {error ? <p className="rounded-md border border-[#e3c6c6] bg-[#fff5f5] px-3 py-2 text-sm text-[#8a3f3f]">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-[#1f5f5e] px-3 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-50"
      >
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
