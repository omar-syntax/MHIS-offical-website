"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

import { demoAccounts, roleLabels, useCms } from "@/lib/cms/store";
import { initials } from "@/lib/cms/format";
import { Button } from "@/components/admin/Button";
import { Input } from "@/components/admin/Field";
import { Icon } from "@/components/admin/Icon";

export default function AdminLoginPage() {
  const router = useRouter();
  const { signIn, session, hydrated } = useCms();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (hydrated && session) router.replace("/admin/");
  }, [hydrated, session, router]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const result = signIn(email, password);
    if (result.ok) {
      router.replace("/admin/");
      return;
    }
    setSubmitting(false);
    setError(result.error ?? "Unable to sign in.");
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError("");
  };

  return (
    <div className="cms-login">
      <aside className="cms-login__aside">
        <Link href="/" className="cms-login__brand">
          <span className="cms-brand__mark">
            <span>M</span>
          </span>
          <span className="cms-brand__text">
            <span className="cms-brand__name">MHIS</span>
            <span className="cms-brand__sub">Content Studio</span>
          </span>
        </Link>

        <div className="cms-login__statement">
          <p className="cms-eyebrow" style={{ color: "rgba(255,255,255,0.55)" }}>
            Manaret Heliopolis International School
          </p>
          <h1>The school&apos;s story, edited with care.</h1>
          <p>
            One calm workspace for pages, stories, people, media, and the details families rely on — built around the
            MHIS voice and design system.
          </p>
        </div>

        <div className="cms-login__quote">
          <Icon name="diamond" size={16} />
          <div>
            <blockquote>
              “Nurture the talents, character and intellect of all learners, challenging them to be a positive influence
              and empowering them to excel in their world.”
            </blockquote>
            <cite>MHIS mission</cite>
          </div>
        </div>
      </aside>

      <main className="cms-login__panel">
        <div className="cms-login__card">
          <p className="cms-eyebrow">Staff access</p>
          <h2>Sign in</h2>
          <p>Use your MHIS staff account to manage the public website.</p>

          <form className="cms-login__form" onSubmit={submit} noValidate>
            <Input
              label="Email address"
              type="email"
              autoComplete="username"
              placeholder="name@mhischool.net"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <div className="cms-field">
              <label className="cms-label" htmlFor="cms-password">
                Password
              </label>
              <div className="cms-login__password">
                <input
                  id="cms-password"
                  className="cms-input"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className="cms-login__reveal"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((current) => !current)}
                >
                  <Icon name="eye" size={16} />
                </button>
              </div>
            </div>

            {error ? (
              <p className="cms-form-error" role="alert">
                {error}
              </p>
            ) : null}

            <Button type="submit" variant="primary" className="cms-login__submit" disabled={submitting} icon="lock">
              {submitting ? "Signing in…" : "Sign in to Content Studio"}
            </Button>
          </form>

          <div className="cms-login__demo">
            <div className="cms-login__demo-head">
              <span>Demo accounts</span>
              <span>Fill credentials</span>
            </div>
            <div className="cms-demo-list">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  className="cms-demo-account"
                  onClick={() => fillDemo(account.email, account.password)}
                  title={`Use ${account.name}'s demo account`}
                >
                  <span className="cms-demo-account__avatar">{initials(account.name)}</span>
                  <span className="cms-demo-account__text">
                    <span className="cms-demo-account__name">{account.name}</span>
                    <span className="cms-demo-account__role">
                      {roleLabels[account.role]} · {account.email}
                    </span>
                  </span>
                  <span className="cms-demo-account__use">Use</span>
                </button>
              ))}
            </div>
          </div>

          <p className="cms-login__foot">
            This is a local demo workspace. Content is saved in this browser only; the data layer is isolated and ready
            for Firebase Auth and Firestore.{" "}
            <Link href="/">Return to the website</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
