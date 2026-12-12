"use client";

import { useEffect, useRef, useState } from "react";

import { cx, sanitizeHtml, stripHtml } from "@/lib/cms/format";
import { Icon } from "@/components/admin/Icon";

type ToolbarAction = {
  label: string;
  icon?: "edit" | "link";
  text?: string;
  run: () => void;
};

export function RichTextEditor({
  value,
  onChange,
  label,
  hint,
  minHeight = 170,
  className,
}: {
  value: string;
  onChange: (html: string) => void;
  label?: string;
  hint?: string;
  minHeight?: number;
  className?: string;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const lastValue = useRef(value);
  const focused = useRef(false);
  const [focusState, setFocusState] = useState(false);
  const [sourceMode, setSourceMode] = useState(false);
  const [source, setSource] = useState(value);

  useEffect(() => {
    if (sourceMode || !editorRef.current || focused.current) return;
    if (editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
    lastValue.current = value;
  }, [value, sourceMode]);

  const emit = () => {
    if (!editorRef.current) return;
    const html = sanitizeHtml(editorRef.current.innerHTML);
    lastValue.current = html;
    setSource(html);
    onChange(html);
  };

  const exec = (command: string, argument?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, argument);
    emit();
  };

  const actions: ToolbarAction[] = [
    { label: "Bold", text: "B", run: () => exec("bold") },
    { label: "Italic", text: "I", run: () => exec("italic") },
    { label: "Underline", text: "U", run: () => exec("underline") },
    { label: "Heading 2", text: "H2", run: () => exec("formatBlock", "<h2>") },
    { label: "Heading 3", text: "H3", run: () => exec("formatBlock", "<h3>") },
    { label: "Paragraph", text: "P", run: () => exec("formatBlock", "<p>") },
    { label: "Bullet list", text: "•", run: () => exec("insertUnorderedList") },
    { label: "Numbered list", text: "1.", run: () => exec("insertOrderedList") },
    {
      label: "Add link",
      icon: "link",
      run: () => {
        const href = window.prompt("Link URL", "https://");
        if (href) exec("createLink", href);
      },
    },
    { label: "Clear formatting", text: "×", run: () => exec("removeFormat") },
  ];

  const words = stripHtml(source).split(/\s+/).filter(Boolean).length;

  return (
    <div className={cx("cms-richtext", focusState && "is-focused", className)}>
      {label ? (
        <div className="cms-richtext__label-row">
          <span className="cms-label">{label}</span>
          <button
            type="button"
            className={cx("cms-richtext__source-toggle", sourceMode && "is-active")}
            onClick={() => {
              if (!sourceMode) {
                setSource(editorRef.current?.innerHTML ?? value);
                setSourceMode(true);
              } else {
                const clean = sanitizeHtml(source);
                setSourceMode(false);
                lastValue.current = clean;
                if (editorRef.current) editorRef.current.innerHTML = clean;
                onChange(clean);
              }
            }}
          >
            {sourceMode ? "Back to editor" : "HTML"}
          </button>
        </div>
      ) : null}

      {sourceMode ? (
        <textarea
          className="cms-richtext__source"
          value={source}
          onChange={(event) => {
            setSource(event.target.value);
            lastValue.current = event.target.value;
            onChange(event.target.value);
          }}
          aria-label="HTML source"
          spellCheck={false}
        />
      ) : (
        <>
          <div className="cms-richtext__toolbar" role="toolbar" aria-label="Text formatting">
            {actions.map((action) => (
              <button
                key={action.label}
                type="button"
                className="cms-richtext__tool"
                title={action.label}
                aria-label={action.label}
                onMouseDown={(event) => event.preventDefault()}
                onClick={action.run}
              >
                {action.icon ? <Icon name={action.icon} size={15} /> : <span aria-hidden="true">{action.text}</span>}
              </button>
            ))}
          </div>
          <div
            ref={editorRef}
            className="cms-richtext__area"
            style={{ minHeight }}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label={label ?? "Rich text content"}
            onFocus={() => {
              focused.current = true;
              setFocusState(true);
              if (editorRef.current && !editorRef.current.innerHTML) {
                editorRef.current.innerHTML = value;
              }
            }}
            onBlur={() => {
              focused.current = false;
              setFocusState(false);
              emit();
            }}
            onInput={emit}
            onPaste={(event) => {
              event.preventDefault();
              const text = event.clipboardData.getData("text/plain");
              document.execCommand("insertText", false, text);
            }}
          />
        </>
      )}
      <div className="cms-richtext__foot">
        <span>{words} {words === 1 ? "word" : "words"}</span>
        {hint ? <span>{hint}</span> : <span>Formatting is cleaned automatically.</span>}
      </div>
    </div>
  );
}
