"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { cx } from "@/lib/cms/format";
import { Icon } from "@/components/admin/Icon";

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  wide,
  eyebrow,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
  eyebrow?: string;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousActive?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const content = (
    <div className="cms-overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={panelRef}
        className={cx("cms-drawer", wide && "cms-drawer--wide")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="cms-drawer__head">
          <div>
            {eyebrow ? <p className="cms-eyebrow">{eyebrow}</p> : null}
            <h2 id={titleId} className="cms-drawer__title">
              {title}
            </h2>
            {subtitle ? <p className="cms-drawer__subtitle">{subtitle}</p> : null}
          </div>
          <button ref={closeRef} type="button" className="cms-btn cms-icon-btn cms-btn--ghost" aria-label="Close panel" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </header>
        <div className="cms-drawer__body">{children}</div>
        {footer ? <footer className="cms-drawer__foot">{footer}</footer> : null}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTarget = panelRef.current?.querySelector<HTMLElement>("button, input, select, textarea, a[href]");
    focusTarget?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousActive?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="cms-overlay cms-overlay--center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={panelRef}
        className={cx("cms-modal", wide && "cms-modal--wide")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="cms-drawer__head">
          <div>
            <h2 id={titleId} className="cms-drawer__title">
              {title}
            </h2>
            {subtitle ? <p className="cms-drawer__subtitle">{subtitle}</p> : null}
          </div>
          <button type="button" className="cms-btn cms-icon-btn cms-btn--ghost" aria-label="Close dialog" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </header>
        <div className="cms-drawer__body">{children}</div>
        {footer ? <footer className="cms-drawer__foot">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  body,
  confirmLabel = "Confirm",
  tone = "danger",
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  body: string;
  confirmLabel?: string;
  tone?: "danger" | "primary";
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <button type="button" className="cms-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={cx("cms-btn", tone === "danger" ? "cms-btn--danger" : "cms-btn--primary")}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="cms-body-copy">{body}</p>
    </Modal>
  );
}
