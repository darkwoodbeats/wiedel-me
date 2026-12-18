"use client";

import { useId, useState, type FormEvent } from "react";
import { formspreeEndpoint, isFormspreeConfigured } from "@/lib/site";
import hero from "@/components/hero/OutrunHero.module.css";
import styles from "./Contact.module.css";

type Status = "idle" | "submitting" | "success" | "error";

/** The three fields a message needs, in the order the meter lights them. */
const REQUIRED = ["name", "email", "message"] as const;
type Required = (typeof REQUIRED)[number];

const DEFAULT_PROMPT = "What do you need, when do you need it, and anything else I should know?";
const SEVERAL_PROMPT = "Tell me a little about each one, and when you need them.";

/**
 * The inquiry form, posting to Formspree (ported from wiedel.me). It submits with fetch so the
 * visitor stays on the site; without JS it still posts normally through `action`. Until a real
 * Formspree ID is configured the form is disabled rather than pretending to work, because the
 * placeholder endpoint 404s and the lead would be lost silently.
 *
 * The services are chips, one tap each instead of a dropdown, and more than one can be picked.
 * Picking one swaps the message box's prompt for the question that service needs answered; picking
 * several asks about each. They post as one "service" field, the picks joined with commas. A three-light meter in the card's
 * header fills as the name, email and message are filled in, and the send button lights up with it.
 */
export function ContactForm({
  serviceOptions,
  subject,
  prompts = {},
}: {
  serviceOptions: string[];
  subject: string;
  prompts?: Record<string, string>;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [name, setName] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [filled, setFilled] = useState<Record<Required, boolean>>({ name: false, email: false, message: false });
  const id = useId();
  const field = (key: string) => `${id}-${key}`;

  const doneCount = REQUIRED.filter((key) => filled[key]).length;
  const ready = doneCount === REQUIRED.length;

  // Each required field counts once it holds something the browser would accept.
  function trackField(event: FormEvent<HTMLFormElement>) {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (!(REQUIRED as readonly string[]).includes(target.name)) return;
    const ok = target.value.trim() !== "" && target.validity.valid;
    setFilled((prev) => (prev[target.name as Required] === ok ? prev : { ...prev, [target.name]: ok }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // One "service" line in the email ("Web design / development, IT help"), not a field per pick.
    const picked = data.getAll("service").map(String);
    data.delete("service");
    if (picked.length) data.set("service", picked.join(", "));
    setName(String(data.get("name") ?? "").trim());
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        form.reset();
        setStatus("success");
        // The thank-you page is what Google Ads and GA4 count as a quote request. A full page load on
        // purpose: URL-based conversion tags count real page loads, not client-side route changes.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/thanks/");
        return;
      }
      // Formspree returns { errors: [{ message }] } for validation problems.
      const payload = await response.json().catch(() => null);
      const message = payload?.errors?.map((e: { message: string }) => e.message).join(", ");
      setErrorMessage(message || "That didn’t go through. Please try again, or email me directly.");
      setStatus("error");
    } catch {
      setErrorMessage("Couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className={styles.success}>
        <svg viewBox="0 0 24 24" className={styles.successMark} aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
        <h3 className={styles.successTitle}>{name ? `Thanks, ${name}.` : "Thanks for reaching out."}</h3>
        <p className={styles.successBody}>
          Your message is in. I read everything myself and usually reply within a day or two. Check your
          inbox, and your spam folder just in case.
        </p>
        <button
          type="button"
          className={hero.secondary}
          onClick={() => {
            setStatus("idle");
            setName("");
            setServices([]);
            setFilled({ name: false, email: false, message: false });
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";
  const errorId = field("error");
  const prompt =
    services.length > 1 ? SEVERAL_PROMPT : (services[0] && prompts[services[0]]) || DEFAULT_PROMPT;

  return (
    <form
      action={formspreeEndpoint}
      method="POST"
      onSubmit={handleSubmit}
      onInput={trackField}
      className={styles.form}
      aria-label="Send an inquiry"
      aria-describedby={status === "error" ? errorId : undefined}
    >
      {/* The card's header: what this is, and how close it is to ready. The fields say the same to assistive tech. */}
      <div className={styles.formHead} aria-hidden="true">
        <span className={styles.formTag}>
          Inquiry <b>{"//"}</b> {ready ? "Ready to send" : "New message"}
        </span>
        <span className={styles.meter} data-ready={ready || undefined}>
          {REQUIRED.map((key, i) => (
            <i key={key} data-on={i < doneCount || undefined} />
          ))}
        </span>
      </div>

      <fieldset disabled={submitting} className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor={field("name")}>Name</label>
          <input id={field("name")} name="name" autoComplete="name" required placeholder="Your name" />
        </div>
        <div className={styles.field}>
          <label htmlFor={field("email")}>Email</label>
          <input
            id={field("email")}
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
          />
        </div>

        <fieldset className={`${styles.field} ${styles.wide} ${styles.chipSet}`}>
          <legend>
            What can I help with? <span className={styles.hint}>Pick any that fit</span>
          </legend>
          <div className={styles.chips}>
            {serviceOptions.map((option) => (
              <label key={option} className={styles.chip}>
                <input
                  type="checkbox"
                  name="service"
                  value={option}
                  checked={services.includes(option)}
                  onChange={(event) =>
                    setServices((prev) =>
                      event.target.checked ? [...prev, option] : prev.filter((picked) => picked !== option),
                    )
                  }
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor={field("message")}>Tell me a little about it</label>
          <textarea id={field("message")} name="message" required rows={5} placeholder={prompt} />
        </div>

        {/* Spam honeypot: hidden from people, tempting to bots. */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.honeypot} />
        <input type="hidden" name="_subject" value={subject} />

        <button
          type="submit"
          disabled={!isFormspreeConfigured || submitting}
          data-ready={ready || undefined}
          className={`${hero.primary} ${styles.submit}`}
        >
          {submitting ? "Sending…" : "Send it my way →"}
        </button>
      </fieldset>

      {status === "error" && (
        <p id={errorId} role="alert" className={styles.error}>
          {errorMessage}
        </p>
      )}

      {!isFormspreeConfigured && (
        <p role="status" className={styles.error}>
          Form not connected yet. Set <code>NEXT_PUBLIC_FORMSPREE_ENDPOINT</code> in <code>.env.local</code> to
          your Formspree URL, then restart the dev server.
        </p>
      )}
    </form>
  );
}
