"use client";

import { useState, type FormEvent } from "react";
import { occasions } from "@/lib/content";
import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "demo" }
  | { kind: "error"; message: string };

const field =
  "mt-2 w-full border-b-2 border-ivoire/40 bg-transparent py-2 text-lg text-ivoire placeholder:text-ivoire/50 focus:border-laiton-clair focus:outline-none";
const label = "block text-sm tracking-wide text-laiton-clair uppercase";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>(
    {},
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const checked = validateEnquiry(data);
    if (!checked.ok) {
      setErrors(checked.errors);
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        status?: string;
        error?: string;
        fields?: typeof errors;
      };
      if (res.ok && json.status === "sent") setStatus({ kind: "sent" });
      else if (res.ok && json.status === "demo") setStatus({ kind: "demo" });
      else {
        if (json.fields) setErrors(json.fields);
        setStatus({
          kind: "error",
          message: json.error ?? "Une erreur est survenue. Réessayez.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Connexion impossible. Vérifiez votre réseau et réessayez.",
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <p role="status" className="font-display text-3xl text-ivoire">
        Merci. Nous revenons vers vous sous 48 heures.
      </p>
    );
  }
  if (status.kind === "demo") {
    return (
      <p role="status" className="font-display text-2xl text-ivoire">
        Votre demande est valide, mais ce site est une démonstration : elle n’a
        pas été envoyée.
      </p>
    );
  }

  const err = (k: keyof Enquiry) =>
    errors[k] ? (
      <span id={`err-${k}`} className="mt-1 block text-sm text-[#ffb4a8]">
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: keyof Enquiry) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `err-${k}` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className={label}>
          Nom
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={field}
          {...aria("name")}
        />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className={label}>
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={field}
          {...aria("email")}
        />
        {err("email")}
      </div>
      <div>
        <label htmlFor="occasion" className={label}>
          Occasion
        </label>
        <select
          id="occasion"
          name="occasion"
          defaultValue=""
          className={`${field} bg-cassis-deep`}
          {...aria("occasion")}
        >
          <option value="" disabled>
            Choisir
          </option>
          {occasions.map((o) => (
            <option key={o.id} value={o.id}>
              {o.title}
            </option>
          ))}
        </select>
        {err("occasion")}
      </div>
      <div>
        <label htmlFor="eventDate" className={label}>
          Date de l’événement
        </label>
        <input
          id="eventDate"
          name="eventDate"
          type="date"
          className={`${field} [color-scheme:dark]`}
          {...aria("eventDate")}
        />
        {err("eventDate")}
      </div>
      <div>
        <label htmlFor="quantity" className={label}>
          Nombre de flacons
        </label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min={10}
          max={2000}
          inputMode="numeric"
          className={field}
          {...aria("quantity")}
        />
        {err("quantity")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Votre idée (facultatif)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className={field}
          {...aria("message")}
        />
        {err("message")}
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="bg-laiton px-8 py-3.5 text-sm font-medium tracking-wide text-encre uppercase transition hover:bg-laiton-clair disabled:opacity-60"
        >
          {status.kind === "sending" ? "Envoi en cours" : "Envoyer ma demande"}
        </button>
        {status.kind === "error" && (
          <p role="alert" className="mt-4 text-[#ffb4a8]">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
