"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loadSampleWeek, login, sendDigestNow, uploadSheets, type ActionState } from "@/app/actions";

const initial: ActionState = { ok: true, message: "" };

function Result({ state }: { state: ActionState }) {
  if (!state.message) return null;
  return (
    <p
      role="status"
      className={`mt-4 whitespace-pre-line border-l-2 py-2 pl-3 font-mono text-[12px] leading-relaxed ${
        state.ok ? "border-cyan bg-[rgb(98_242_255/0.05)] text-cyan" : "border-horizon bg-[rgb(255_42_140/0.06)] text-horizon-core"
      }`}
    >
      {state.message}
    </p>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 22 10" className="h-2.5 w-5" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden>
    <path d="M0 5h20M16 1l4 4-4 4" />
  </svg>
);

export function SubmitButton({ children, pending, ghost, name, value, arrow }: {
  children: React.ReactNode;
  pending?: string;
  ghost?: boolean;
  name?: string;
  value?: string;
  arrow?: boolean;
}) {
  const status = useFormStatus();
  return (
    <button type="submit" name={name} value={value} disabled={status.pending} className={ghost ? "btn-ghost" : "btn"}>
      {status.pending && pending ? (
        <>
          <span className="inline-block h-1.5 w-1.5 animate-pulse bg-cyan shadow-[0_0_8px_#62f2ff]" aria-hidden />
          {pending}
        </>
      ) : (
        <>
          {children}
          {arrow ? <Arrow /> : null}
        </>
      )}
    </button>
  );
}

export function UploadForm() {
  const [state, action] = useActionState(uploadSheets, initial);
  return (
    <form action={action}>
      <label className="hud block" htmlFor="file">Price sheets: PDF, CSV or a saved email</label>
      <input
        id="file"
        name="file"
        type="file"
        multiple
        accept=".pdf,.csv,.txt,.tsv,application/pdf,text/csv,text/plain"
        className="file-field mt-3"
      />
      <div className="mt-5">
        <SubmitButton pending="Reading… a PDF can take a minute" arrow>Read sheets</SubmitButton>
      </div>
      <Result state={state} />
    </form>
  );
}

export function SampleWeekButtons() {
  const [state, action] = useActionState(loadSampleWeek, initial);
  return (
    <form action={action}>
      <div className="flex flex-wrap gap-3">
        <SubmitButton name="week" value="1" pending="Reading…" ghost>Load week 1</SubmitButton>
        <SubmitButton name="week" value="2" pending="Reading…">Load week 2</SubmitButton>
      </div>
      <Result state={state} />
    </form>
  );
}

export function DigestButton({ label }: { label: string }) {
  const [state, action] = useActionState(sendDigestNow, initial);
  return (
    <form action={action}>
      <SubmitButton pending="Sending…" arrow>{label}</SubmitButton>
      <Result state={state} />
    </form>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(login, initial);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <label className="hud block" htmlFor="passcode">Passcode</label>
      <input id="passcode" name="passcode" type="password" autoComplete="current-password" className="field" required />
      <SubmitButton pending="Checking…" arrow>Sign in</SubmitButton>
      <Result state={state} />
    </form>
  );
}
