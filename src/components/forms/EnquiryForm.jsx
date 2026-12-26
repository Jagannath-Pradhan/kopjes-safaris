"use client";

import { useActionState } from "react";
import { submitEnquiry } from "@/lib/actions/enquiries";
import { MONTHS } from "@/lib/utils";
import Link from "next/link";

const initialState = { status: "idle", errors: {}, message: "" };
const interests = ["Big cats", "Migration", "Gorillas", "Photography", "Walking", "Family friendly", "Honeymoon", "Culture"];

const field =
  "mt-2 w-full rounded-xl border border-night/25 bg-white px-4 py-3 text-base outline-none focus:border-acacia focus:ring-2 focus:ring-gold";

function Field({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-flame">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({ type = "contact", destinations = [], defaultDestination = "", defaultMessage = "" }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const tailor = type === "tailor-made";

  const groups = destinations.reduce((acc, d) => {
    (acc[d.country] ??= []).push(d);
    return acc;
  }, {});

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl bg-acacia p-8 text-stone">
        <h3 className="text-2xl font-bold">Enquiry sent</h3>
        <p className="mt-3 text-stone/85">{state.message}</p>
      </div>
    );
  }

  const err = state.errors;
  const describe = (name) => (err[name] ? `${name}-error` : undefined);

  return (
    <form action={formAction} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="type" value={type} />
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="Full name" name="name" error={err.name}>
        <input id="name" name="name" autoComplete="name" required aria-invalid={!!err.name} aria-describedby={describe("name")} className={field} />
      </Field>
      <Field label="Email" name="email" error={err.email}>
        <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!err.email} aria-describedby={describe("email")} className={field} />
      </Field>
      <Field label="Phone (optional)" name="phone">
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </Field>
      <Field label="Number of travellers" name="travellers">
        <input id="travellers" name="travellers" type="number" min="1" max="30" defaultValue="2" className={field} />
      </Field>
      <Field label="Preferred month of travel" name="month">
        <select id="month" name="month" className={field} defaultValue="">
          <option value="">Not sure yet</option>
          {MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Destination you are most interested in" name="destination">
        <select id="destination" name="destination" className={field} defaultValue={defaultDestination}>
          <option value="">Open to suggestions</option>
          {Object.entries(groups).map(([country, places]) => (
            <optgroup key={country} label={country}>
              {places.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </optgroup>
          ))}
        </select>
      </Field>

      {tailor && (
        <>
          <Field label="Budget per person (excluding flights)" name="budget">
            <select id="budget" name="budget" className={field} defaultValue="">
              <option value="">Not sure yet</option>
              <option>Under $3,000</option>
              <option>$3,000 to $5,000</option>
              <option>$5,000 to $8,000</option>
              <option>Over $8,000</option>
            </select>
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="font-medium">What do you want to see or do?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {interests.map((i) => (
                <label key={i} className="cursor-pointer">
                  <input type="checkbox" name="interests" value={i} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-night/30 px-4 py-2 text-sm peer-checked:border-night peer-checked:bg-night peer-checked:text-stone peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-gold">
                    {i}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}

      <div className="sm:col-span-2">
        <Field label={tailor ? "Anything else we should know?" : "How can we help?"} name="message" error={err.message}>
          <textarea id="message" name="message" rows={5} required defaultValue={defaultMessage} aria-invalid={!!err.message} aria-describedby={describe("message")} className={field} />
        </Field>
      </div>

      <div className="sm:col-span-2">
        {state.status === "error" && (
          <p role="alert" className="mb-4 font-medium text-flame">
            {state.message}
          </p>
        )}
        <p className="mb-4 text-sm text-muted">
          By sending this form you agree to our{" "}
          <Link href="/privacy-policy" className="font-medium text-night underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-night px-8 py-3.5 font-semibold text-stone transition-colors hover:bg-acacia disabled:opacity-60 cursor-pointer"
        >
          {pending ? "Sending..." : tailor ? "Send my trip request" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
