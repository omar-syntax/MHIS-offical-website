"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

import { cx } from "@/lib/cms/format";

export function Field({
  label,
  hint,
  error,
  htmlFor,
  optional,
  className,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("cms-field", className)}>
      <label className="cms-label" htmlFor={htmlFor}>
        {label}
        {optional ? <span className="cms-label__optional">Optional</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="cms-hint">{hint}</p> : null}
      {error ? (
        <p className="cms-hint cms-hint--error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  wrapClassName?: string;
  prefix?: string;
};

export function Input({ label, hint, error, optional, wrapClassName, prefix, className, id, ...rest }: InputProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const control = (
    <div className={cx("cms-input-wrap", prefix && "cms-input-wrap--prefix", error && "has-error")}>
      {prefix ? <span className="cms-input-prefix">{prefix}</span> : null}
      <input id={inputId} className={cx("cms-input", className)} {...rest} />
    </div>
  );
  if (!label) return control;
  return (
    <Field label={label} hint={hint} error={error} optional={optional} htmlFor={inputId} className={wrapClassName}>
      {control}
    </Field>
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  wrapClassName?: string;
};

export function Textarea({ label, hint, error, optional, wrapClassName, className, id, ...rest }: TextareaProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const control = <textarea id={inputId} className={cx("cms-textarea", className)} {...rest} />;
  if (!label) return control;
  return (
    <Field label={label} hint={hint} error={error} optional={optional} htmlFor={inputId} className={wrapClassName}>
      {control}
    </Field>
  );
}

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  wrapClassName?: string;
  options: { value: string; label: string }[];
};

export function Select({ label, hint, error, optional, wrapClassName, className, id, options, ...rest }: SelectProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const control = (
    <select id={inputId} className={cx("cms-select", className)} {...rest}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
  if (!label) return control;
  return (
    <Field label={label} hint={hint} error={error} optional={optional} htmlFor={inputId} className={wrapClassName}>
      {control}
    </Field>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="cms-toggle">
      <span className="cms-toggle__text">
        <span className="cms-toggle__label">{label}</span>
        {hint ? <span className="cms-toggle__hint">{hint}</span> : null}
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="cms-toggle__input"
      />
      <span className="cms-toggle__track" aria-hidden="true">
        <span className="cms-toggle__thumb" />
      </span>
    </label>
  );
}
