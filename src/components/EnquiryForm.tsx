"use client";

import { useEffect, useId, useState } from "react";
import { courses } from "@/lib/site";

type Values = {
  name: string;
  phone: string;
  email: string;
  course: string;
  message: string;
  consent: boolean;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", email: "", course: "", message: "", consent: false };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, "")))
    e.phone = "Enter a valid 10-digit mobile number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
    e.email = "Enter a valid email address or leave it blank.";
  if (!v.consent) e.consent = "Please agree to be contacted so we can respond.";
  return e;
}

/**
 * UI-only enquiry form. It validates input and shows a success state,
 * but does not send data anywhere. Connect it to a form service when ready.
 */
export function EnquiryForm({ defaultCourse = "" }: { defaultCourse?: string }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ ...empty, course: defaultCourse });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  // Pre-select the course from ?course=slug (keeps the page statically rendered).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("course");
    if (slug && courses.some((c) => c.slug === slug)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((prev) => ({ ...prev, course: slug }));
    }
  }, []);

  const set = <K extends keyof Values>(key: K, value: Values[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center">
        <p className="text-4xl" aria-hidden="true">
          ✓
        </p>
        <h3 className="mt-2 text-2xl font-bold text-success">Thank you, {values.name.split(" ")[0]}.</h3>
        <p className="mt-2 text-muted">
          Your details have been noted. The institute team will get in touch to share program
          information.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ ...empty, course: defaultCourse });
            setDone(false);
          }}
          className="mt-6 min-h-11 rounded-lg border border-line px-5 font-semibold text-navy hover:bg-soft"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const field =
    "mt-1.5 block min-h-12 w-full rounded-xl border bg-soft px-4 py-2.5 text-foreground transition-colors placeholder:text-muted/70 focus:border-accent focus:bg-white";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5 rounded-[2rem] bg-white p-6 shadow-2xl shadow-black/20 sm:p-9"
    >
      <p className="text-sm text-muted">
        We only ask for what we need to respond. Fields marked * are required.
      </p>

      <div>
        <label htmlFor={`${uid}-name`} className="font-medium text-navy">
          Full name *
        </label>
        <input
          id={`${uid}-name`}
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${uid}-name-err` : undefined}
          className={`${field} ${errors.name ? "border-danger" : "border-line"}`}
        />
        {errors.name && (
          <p id={`${uid}-name-err`} className="mt-1.5 text-sm text-danger">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-phone`} className="font-medium text-navy">
            Mobile number *
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={`${field} ${errors.phone ? "border-danger" : "border-line"}`}
          />
          {errors.phone && (
            <p id={`${uid}-phone-err`} className="mt-1.5 text-sm text-danger">
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="font-medium text-navy">
            Email (optional)
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={`${field} ${errors.email ? "border-danger" : "border-line"}`}
          />
          {errors.email && (
            <p id={`${uid}-email-err`} className="mt-1.5 text-sm text-danger">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-course`} className="font-medium text-navy">
          Program of interest (optional)
        </label>
        <select
          id={`${uid}-course`}
          value={values.course}
          onChange={(e) => set("course", e.target.value)}
          className={`${field} border-line`}
        >
          <option value="">Not sure yet</option>
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="font-medium text-navy">
          Message (optional)
        </label>
        <textarea
          id={`${uid}-message`}
          rows={4}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          className={`${field} border-line`}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-foreground">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
            className="mt-1 size-5 shrink-0 accent-navy"
          />
          <span>
            I agree to be contacted by DP Institute about this enquiry. Read the{" "}
            <a href="/privacy-policy" className="font-semibold text-navy underline">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-err`} className="mt-1.5 text-sm text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="min-h-12 rounded-full bg-accent px-7 font-semibold text-navy shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:bg-accent-600"
      >
        Submit enquiry
      </button>
    </form>
  );
}
