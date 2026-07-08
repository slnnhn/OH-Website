"use client";

import { FormEvent, useCallback, useEffect, useId, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  resetForm,
  setStatus,
  updateField,
} from "@/store/demoRequestSlice";

const ROLE_OPTIONS = [
  { value: "", label: "Select your role" },
  { value: "clinic-provider-group", label: "Clinic / provider group" },
  { value: "health-plan", label: "Health plan" },
  { value: "employer", label: "Employer" },
  { value: "coaching-program", label: "Coaching program" },
  { value: "concierge-practice", label: "Concierge practice" },
  { value: "other", label: "Other" },
] as const;

const INTENT_OPTIONS = [
  { value: "demo", label: "Request a demo" },
  { value: "sales", label: "Talk to sales" },
  { value: "waitlist", label: "Join the waitlist" },
  { value: "partnership", label: "Partner with us" },
] as const;

type Intent = (typeof INTENT_OPTIONS)[number]["value"];

type FieldErrors = Partial<
  Record<"name" | "email" | "organization" | "role" | "intent", string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(
  name: string,
  email: string,
  organization: string,
  role: string,
  intent: Intent | "",
): FieldErrors {
  const errors: FieldErrors = {};

  if (!name.trim()) errors.name = "Full name is required.";
  if (!email.trim()) {
    errors.email = "Work email is required.";
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!organization.trim()) errors.organization = "Organization is required.";
  if (!role) errors.role = "Select your role.";
  if (!intent) errors.intent = "Select what you'd like to do.";

  return errors;
}

export default function DemoForm() {
  const dispatch = useAppDispatch();
  const { name, email, organization, role, message, status } = useAppSelector(
    (s) => s.demoRequest,
  );
  const [intent, setIntent] = useState<Intent>("demo");
  const [errors, setErrors] = useState<FieldErrors>({});
  const formId = useId();

  useEffect(() => {
    const syncIntentFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (
        hash === "demo" ||
        hash === "sales" ||
        hash === "waitlist" ||
        hash === "partnership"
      ) {
        setIntent(hash);
      }
    };

    syncIntentFromHash();
    window.addEventListener("hashchange", syncIntentFromHash);
    return () => window.removeEventListener("hashchange", syncIntentFromHash);
  }, []);

  const fieldId = (field: string) => `${formId}-${field}`;
  const errorId = (field: string) => `${formId}-${field}-error`;

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validate(name, email, organization, role, intent);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;

      dispatch(setStatus("submitting"));

      window.setTimeout(() => {
        dispatch(setStatus("success"));
      }, 900);
    },
    [dispatch, email, intent, name, organization, role],
  );

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-sage-soft bg-sage-soft/30 p-8 text-center"
      >
        <p className="font-display text-2xl text-pine">
          Thanks — we&apos;ll be in touch shortly.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          A member of our team will respond to your request soon.
        </p>
        <button
          type="button"
          onClick={() => {
            dispatch(resetForm());
            setIntent("demo");
            setErrors({});
          }}
          className="mt-6 inline-flex min-h-11 items-center px-2 py-2 text-sm font-medium text-sage underline-offset-4 hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      id="demo-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-porcelain p-6 lg:p-8"
      aria-busy={status === "submitting"}
    >
      <div className="flex flex-col gap-5">
        <div>
          <label htmlFor={fieldId("name")} className="text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              dispatch(updateField({ field: "name", value: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors outline-none focus:border-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          />
          {errors.name ? (
            <p id={errorId("name")} className="mt-2 text-sm text-pine" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("email")} className="text-sm font-medium text-ink">
            Work email
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              dispatch(updateField({ field: "email", value: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors outline-none focus:border-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          />
          {errors.email ? (
            <p id={errorId("email")} className="mt-2 text-sm text-pine" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={fieldId("organization")}
            className="text-sm font-medium text-ink"
          >
            Organization
          </label>
          <input
            id={fieldId("organization")}
            name="organization"
            type="text"
            autoComplete="organization"
            required
            value={organization}
            onChange={(e) => {
              dispatch(
                updateField({ field: "organization", value: e.target.value }),
              );
              if (errors.organization) {
                setErrors((prev) => ({ ...prev, organization: undefined }));
              }
            }}
            aria-invalid={errors.organization ? true : undefined}
            aria-describedby={
              errors.organization ? errorId("organization") : undefined
            }
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors outline-none focus:border-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          />
          {errors.organization ? (
            <p
              id={errorId("organization")}
              className="mt-2 text-sm text-pine"
              role="alert"
            >
              {errors.organization}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("role")} className="text-sm font-medium text-ink">
            Role
          </label>
          <select
            id={fieldId("role")}
            name="role"
            required
            value={role}
            onChange={(e) => {
              dispatch(updateField({ field: "role", value: e.target.value }));
              if (errors.role) setErrors((prev) => ({ ...prev, role: undefined }));
            }}
            aria-invalid={errors.role ? true : undefined}
            aria-describedby={errors.role ? errorId("role") : undefined}
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors outline-none focus:border-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            {ROLE_OPTIONS.map((option) => (
              <option key={option.value || "placeholder"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.role ? (
            <p id={errorId("role")} className="mt-2 text-sm text-pine" role="alert">
              {errors.role}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("intent")} className="text-sm font-medium text-ink">
            I&apos;d like to
          </label>
          <select
            id={fieldId("intent")}
            name="intent"
            required
            value={intent}
            onChange={(e) => {
              setIntent(e.target.value as Intent);
              if (errors.intent) {
                setErrors((prev) => ({ ...prev, intent: undefined }));
              }
            }}
            aria-invalid={errors.intent ? true : undefined}
            aria-describedby={errors.intent ? errorId("intent") : undefined}
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors outline-none focus:border-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            {INTENT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.intent ? (
            <p id={errorId("intent")} className="mt-2 text-sm text-pine" role="alert">
              {errors.intent}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={fieldId("message")} className="text-sm font-medium text-ink">
            Message <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <textarea
            id={fieldId("message")}
            name="message"
            rows={4}
            value={message}
            onChange={(e) =>
              dispatch(updateField({ field: "message", value: e.target.value }))
            }
            className="mt-2 w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors outline-none focus:border-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 w-full rounded-full bg-pine px-6 py-3.5 text-sm font-medium text-porcelain transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Submit request"}
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
        We&apos;ll only use your details to respond to your request.
      </p>
    </form>
  );
}
