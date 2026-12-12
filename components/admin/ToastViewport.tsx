"use client";

import { useCms } from "@/lib/cms/store";
import { Icon } from "@/components/admin/Icon";
import { cx } from "@/lib/cms/format";

export function ToastViewport() {
  const { toasts, dismissToast } = useCms();

  return (
    <div className="cms-toasts" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={cx("cms-toast", `cms-toast--${toast.tone}`)}>
          <span className="cms-toast__icon" aria-hidden="true">
            <Icon name={toast.tone === "error" ? "alert" : toast.tone === "info" ? "info" : "checkCircle"} size={17} />
          </span>
          <p>{toast.message}</p>
          <button type="button" className="cms-toast__close" aria-label="Dismiss notification" onClick={() => dismissToast(toast.id)}>
            <Icon name="close" size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
