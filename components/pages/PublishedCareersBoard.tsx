"use client";

import { useEffect, useState, type FormEvent } from "react";
import { sanitizeHtml } from "@/lib/format";

type Job = {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  location: string;
  summary: string;
  description: string;
  requirements: string[];
  applyEmail: string;
  deadline?: string;
};

type UploadedCv = { key: string; name: string };

const inputClass = "w-full rounded-xl border border-line bg-white px-4 py-3 font-ui text-sm text-ink outline-none focus-visible:ring-2 focus-visible:ring-brand";

export function PublishedCareersBoard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selected, setSelected] = useState<Job | null>(null);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", message: "" });
  const [cv, setCv] = useState<UploadedCv | null>(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/public/jobs/", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { jobs: [] }))
      .then((body: { jobs?: Job[] }) => {
        if (active) setJobs(body.jobs ?? []);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  if (jobs.length === 0) return null;

  async function uploadCv(file: File): Promise<UploadedCv> {
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/public/applications/upload/", { method: "POST", body });
    const payload = (await response.json()) as { ok?: boolean; key?: string; name?: string; error?: { message?: string } };
    if (!response.ok || !payload.ok || !payload.key) {
      throw new Error(payload.error?.message ?? "CV upload failed.");
    }
    return { key: payload.key, name: payload.name || file.name };
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!selected) return;
    setStatus("submitting");
    setError(null);
    try {
      let attachment = cv;
      if (cvFile && (!attachment || attachment.name !== cvFile.name)) {
        attachment = await uploadCv(cvFile);
        setCv(attachment);
      }
      const response = await fetch("/api/public/applications/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          jobId: selected.id,
          cvKey: attachment?.key,
          cvName: attachment?.name,
        }),
      });
      const payload = (await response.json()) as { error?: { message?: string } };
      if (!response.ok) throw new Error(payload.error?.message ?? "Application could not be submitted.");
      setForm({ fullName: "", email: "", phone: "", message: "" });
      setCv(null);
      setCvFile(null);
      setStatus("success");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Application could not be submitted.");
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto mt-16 w-[min(calc(100%-40px),1180px)] font-ui" aria-labelledby="open-positions-heading">
      <h2 id="open-positions-heading" className="text-center font-display text-[clamp(28px,3vw,40px)] text-ink">Open Positions</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7 text-ink-muted">Explore current opportunities at MHIS and submit your application directly.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <ul className="space-y-3">
          {jobs.map((job) => (
            <li key={job.id}>
              <button
                type="button"
                onClick={() => { setSelected(job); setStatus("idle"); setError(null); }}
                className={`w-full rounded-2xl border p-5 text-left transition ${selected?.id === job.id ? "border-brand bg-brand-soft/30" : "border-line bg-white hover:border-brand"}`}
              >
                <p className="text-base font-semibold text-ink">{job.title}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">{job.department} · {job.employmentType} · {job.location}</p>
                {job.summary ? <p className="mt-2 text-sm leading-6 text-ink-muted">{job.summary}</p> : null}
                {job.deadline ? <p className="mt-2 text-xs text-ink-muted">Apply by {job.deadline}</p> : null}
              </button>
            </li>
          ))}
        </ul>

        <div className="rounded-2xl border border-line bg-white p-6">
          {!selected ? (
            <p className="text-sm text-ink-muted">Select a position to review its details and apply.</p>
          ) : (
            <>
              <h3 className="text-lg font-semibold text-ink">{selected.title}</h3>
              {selected.description ? (
                <div
                  className="mt-3 max-h-48 overflow-auto text-sm leading-7 text-ink-muted [&_a]:text-brand [&_a]:underline [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(selected.description) }}
                />
              ) : null}
              {selected.requirements.length > 0 ? (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Requirements</p>
                  <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-ink-muted">{selected.requirements.map((item, index) => <li key={index}>{item}</li>)}</ul>
                </div>
              ) : null}
              <form onSubmit={(event) => void submit(event)} className="mt-6 space-y-3 border-t border-line pt-5">
                <p className="text-sm font-semibold text-ink">Apply for this position</p>
                <input required placeholder="Full name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} className={inputClass} autoComplete="name" />
                <input required type="email" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className={inputClass} autoComplete="email" />
                <input placeholder="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className={inputClass} autoComplete="tel" />
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-ink-muted" htmlFor="career-cv">CV / résumé (PDF, DOC, DOCX, max 5 MB)</label>
                  <input
                    id="career-cv"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={(event) => {
                      const file = event.target.files?.[0] ?? null;
                      setCvFile(file);
                      setCv(null);
                    }}
                    className="block w-full rounded-xl border border-line bg-white px-3 py-2.5 font-ui text-sm text-ink file:mr-3 file:rounded-lg file:border-0 file:bg-brand-soft/40 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand"
                  />
                  {cv?.name ? <p className="mt-2 text-xs text-ink-muted">Uploaded: {cv.name}</p> : null}
                </div>
                <textarea rows={3} placeholder="Cover note" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} className={inputClass} />
                {error ? <p className="rounded-xl border border-[#e8caca] bg-[#fff6f6] p-3 text-sm text-[#8a3f3f]">{error}</p> : null}
                {status === "success" ? <p className="rounded-xl border border-[#d3e4e1] bg-[#f1f8f7] p-3 text-sm text-[#1f5f5e]">Application received. Thank you.</p> : null}
                <button type="submit" disabled={status === "submitting"} className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50">
                  {status === "submitting" ? "Submitting…" : "Submit application"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
