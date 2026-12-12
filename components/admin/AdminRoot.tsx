"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useCms } from "@/lib/cms/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { ToastViewport } from "@/components/admin/ToastViewport";
import { Icon } from "@/components/admin/Icon";

export function AdminRoot({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/admin";
  const router = useRouter();
  const { hydrated, session } = useCms();
  const isLogin = pathname.replace(/\/$/, "") === "/admin/login";
  const needsAuth = hydrated && !session && !isLogin;

  useEffect(() => {
    if (needsAuth) router.replace("/admin/login/");
  }, [needsAuth, router]);

  useEffect(() => {
    if (hydrated && session && isLogin) router.replace("/admin/");
  }, [hydrated, session, isLogin, router]);

  if (!hydrated) {
    return (
      <div className="admin-root">
        <div className="cms-boot" role="status" aria-live="polite">
          <span className="cms-boot__mark">
            <Icon name="diamond" size={22} />
          </span>
          <p>Loading Content Studio…</p>
        </div>
      </div>
    );
  }

  if (isLogin) {
    return (
      <div className="admin-root">
        {children}
        <ToastViewport />
      </div>
    );
  }

  if (!session || needsAuth) {
    return (
      <div className="admin-root">
        <div className="cms-boot" role="status" aria-live="polite">
          <span className="cms-boot__mark">
            <Icon name="lock" size={20} />
          </span>
          <p>Taking you to sign in…</p>
        </div>
        <ToastViewport />
      </div>
    );
  }

  return (
    <>
      <AdminShell>{children}</AdminShell>
      <ToastViewport />
    </>
  );
}
