"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type SyntheticEvent } from "react";
import { THANKS_PATH } from "@/blocks/contact-path.generated";
import { noteForm } from "@/content/contact";
import { contactFields, honeypot, type ContactFieldSpec } from "@/content/contact-fields";
import { providers } from "@/content/providers";
import type { DirectContact } from "@/lib/direct-contact";
import { validateContact, type ContactField, type ContactInput } from "@/lib/contact-validation";
import { track } from "@/tracking/track";
import { buttonClass } from "./Button";
import { turnstileSiteKey, useTurnstile } from "./useTurnstile";

type Errors = Partial<Record<ContactField, string>>;
type SendError = keyof typeof noteForm.sendErrors;

const label = "block text-label font-semibold text-snow";
const control =
  "mt-2 block w-full rounded-field border border-mist bg-night px-3.5 text-control text-snow scheme-dark placeholder:text-mist focus:border-amber aria-[invalid=true]:border-error";

function ErrorLine({ id, message }: { id: string; message?: string }) {
  return (
    <div id={id} aria-live="polite">
      {message ? (
        <p className="mt-2 flex items-start gap-2 text-label text-error">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.75 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75">
            <circle cx="8" cy="8" r="6.25" />
          </svg>
          {message}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The contact form: the six required fields from the copy deck (`contactFields`). It validates with the same rules as
 * the Worker (`src/lib/contact-validation.ts`), gets a Turnstile token, and posts JSON to `/api/contact`
 * (worker/contact.ts). Only a real success moves on to /contact-us/thanks. Nothing the visitor typed goes in the URL or
 * in browser storage. Every failure keeps the visitor's answers. No `action`, and `method="post"`, so without JavaScript
 * nothing is sent.
 */
/**
 * `name` names the form for screen readers; the default is the deck's button label. `idPrefix` starts every field id.
 * Only the block showcase, which shows two forms, passes others, so its two forms have no id in common.
 */
/** `direct` is the phone and public email from business.json, passed by the server block because this is a client component. */
export function ContactForm({ direct, name = noteForm.formLabel, idPrefix = "cf" }: { direct: Pick<DirectContact, "phone" | "email">; name?: string; idPrefix?: string }) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<SendError | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const {
    containerRef: turnstileRef,
    start: startTurnstile,
    getToken,
    reset: resetTurnstile,
    isConfigError: turnstileConfigError,
  } = useTurnstile(providers.turnstileSiteKey);

  function showFieldErrors(fields: ContactField[]) {
    const next: Errors = {};
    for (const field of fields) next[field] = noteForm.errors[field];
    setErrors(next);
    const first = contactFields.find((f) => next[f.key]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${idPrefix}-${first.key}`)?.focus();
  }

  function fail(error: SendError) {
    resetTurnstile();
    setSending(false);
    setSendError(error);
  }

  async function submit(event: SyntheticEvent) {
    event.preventDefault();
    if (sending || !formRef.current) return;
    const trap = new FormData(formRef.current).get(honeypot.name);
    const answers: ContactInput = { ...values };

    setSendError(null);
    const result = validateContact(answers);
    if (!result.ok) {
      showFieldErrors(result.fields);
      if (result.fields.length === 0) setSendError("notVerified");
      return;
    }
    setErrors({});
    // A missing site key can't verify anything, so it is an honest failure. The launch gate checks the key itself.
    if (!turnstileSiteKey(providers.turnstileSiteKey)) {
      setSendError("failed");
      return;
    }

    setSending(true);
    const token = await getToken();
    // A Turnstile setup error (for example a hostname missing from the widget) is our fault, so retrying can't help.
    if (!token) return fail(turnstileConfigError() ? "failed" : "notVerified");

    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ ...answers, [honeypot.name]: typeof trap === "string" ? trap : "", turnstileToken: token }),
      });
    } catch {
      return fail("failed");
    }
    const body = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; fields?: unknown } | null;

    if (response.ok && body?.ok === true) {
      track("lead", { form_id: "contact" });
      router.push(THANKS_PATH);
      return;
    }
    if (response.status === 400 && body?.error === "invalid" && Array.isArray(body.fields)) {
      resetTurnstile();
      setSending(false);
      const known = new Set<string>(contactFields.map((f) => f.key));
      showFieldErrors(body.fields.filter((f): f is ContactField => typeof f === "string" && known.has(f)));
      return;
    }
    if (response.status === 429) return fail("rateLimited");
    if (body?.error === "rejected") return fail("notVerified");
    return fail("failed");
  }

  function renderField(spec: ContactFieldSpec) {
    const id = `${idPrefix}-${spec.key}`;
    const error = errors[spec.key];
    const shared = {
      id,
      name: spec.key,
      required: true,
      "aria-required": true as const,
      autoComplete: spec.autoComplete,
      maxLength: spec.maxLength,
      "aria-invalid": error ? ("true" as const) : undefined,
      "aria-describedby": error ? `${id}-error` : undefined,
      value: values[spec.key] ?? "",
      onChange: (ev: { target: { value: string } }) => setValues((previous) => ({ ...previous, [spec.key]: ev.target.value })),
    };
    return (
      <div key={spec.key} className={spec.key === "firstName" || spec.key === "lastName" ? "" : "sm:col-span-2"}>
        <label htmlFor={id} className={label}>
          {spec.label}
        </label>
        {spec.kind === "textarea" ? (
          <textarea {...shared} rows={6} className={`${control} min-h-40 py-3`} />
        ) : (
          <input {...shared} type={spec.kind} className={`${control} h-13`} />
        )}
        <ErrorLine id={`${id}-error`} message={error} />
      </div>
    );
  }

  const failedMessage = direct.email
    ? noteForm.sendErrors.failed.replace("{email}", direct.email).replace("{phone}", direct.phone)
    : noteForm.sendErrors.failedNoEmail.replace("{phone}", direct.phone);
  const sendMessage = sendError === "failed" ? failedMessage : sendError ? noteForm.sendErrors[sendError] : null;

  return (
    <div className="rounded-panel bg-dusk-deep p-5 sm:p-6 md:p-9">
      <form ref={formRef} method="post" noValidate aria-label={name} onSubmit={submit} onFocus={startTurnstile} className="space-y-6">
        <p className="text-label text-mist">{noteForm.requiredNote}</p>
        <div className="grid gap-6 sm:grid-cols-2">{contactFields.map(renderField)}</div>

        {/* Spam trap: hidden from people and screen readers, out of the tab order. A filled value is refused. */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor={`${idPrefix}-fax`}>{honeypot.label}</label>
          <input id={`${idPrefix}-fax`}name={honeypot.name} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        <div>
          {/* Turnstile draws here only if Cloudflare needs the visitor to click. */}
          <div ref={turnstileRef} className="not-empty:mb-4" />
          <button
            type="submit"
            aria-disabled={sending ? "true" : undefined}
            aria-busy={sending ? "true" : undefined}
            className={`${buttonClass({ fullWidthOnMobile: true })} aria-disabled:cursor-wait aria-disabled:opacity-70`}
          >
            {noteForm.submitLabel}
          </button>
        </div>

        <div role="status">{sendMessage ? <p className="text-label text-error">{sendMessage}</p> : null}</div>
      </form>
    </div>
  );
}
