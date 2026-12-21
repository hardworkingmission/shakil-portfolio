"use client";

import { useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { sendContact } from "./actions";
import {
  contactSchema,
  opportunityTypes,
  type ContactInput,
  type ContactResult,
} from "./schema";

const fields = [
  {
    name: "name",
    label: "Name",
    autoComplete: "name",
    maxLength: 100,
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    autoComplete: "email",
    maxLength: 254,
    type: "email",
  },
  {
    name: "subject",
    label: "Subject",
    autoComplete: "off",
    maxLength: 120,
    type: "text",
  },
] as const;

export function ContactForm({ ready }: { ready: boolean }) {
  const [result, setResult] = useState<ContactResult | null>(null);
  const reducedMotion = useReducedMotion();
  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>();
  const submit = handleSubmit(async (data) => {
    setResult(null);
    const validated = contactSchema.safeParse(data);
    if (!validated.success) {
      for (const { path, message } of validated.error.issues)
        setError(path[0] as keyof ContactInput, { message });
      const first = validated.error.issues[0]?.path[0] as
        keyof ContactInput | undefined;
      if (first && first !== "website") setFocus(first);
      return;
    }
    try {
      const response = await sendContact(validated.data);
      setResult(response);
      if (response.status === "success") reset();
    } catch {
      setResult({
        status: "failed",
        message:
          "Message delivery could not be confirmed. Please reach out on LinkedIn.",
      });
    }
  });

  return (
    <form className="card pad stack" noValidate onSubmit={submit}>
      {!ready && (
        <p>
          Email delivery is unavailable. You can contact Shakil on LinkedIn.
        </p>
      )}
      {fields.map(({ name, label, ...attributes }) => (
        <div className="field" key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            className="control"
            {...attributes}
            {...register(name)}
            required
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
          />
          {errors[name] && (
            <p className="error-message" id={`${name}-error`}>
              {errors[name].message}
            </p>
          )}
        </div>
      ))}
      <div className="field">
        <label htmlFor="opportunity">Opportunity type</label>
        <select
          className="control"
          id="opportunity"
          {...register("opportunity")}
          required
          aria-invalid={Boolean(errors.opportunity)}
          aria-describedby={
            errors.opportunity ? "opportunity-error" : undefined
          }
        >
          <option value="">Select an opportunity</option>
          {opportunityTypes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errors.opportunity && (
          <p className="error-message" id="opportunity-error">
            {errors.opportunity.message}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          className="control"
          maxLength={3000}
          {...register("message")}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p className="error-message" id="message-error">
            {errors.message.message}
          </p>
        )}
      </div>
      <div hidden>
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          autoComplete="off"
          tabIndex={-1}
          {...register("website")}
        />
      </div>
      <div>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send Message"}
        </Button>
      </div>
      <div role="status" aria-live="polite">
        {result && (
          <LazyMotion features={domAnimation}>
            <m.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.12 }}
              className={result.status === "success" ? "" : "error-message"}
            >
              {result.message}
            </m.p>
          </LazyMotion>
        )}
      </div>
    </form>
  );
}
