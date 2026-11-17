"use client";

import { useState } from "react";

/** Live label preview: typing updates the bottle label, so visitors see their own event on it. */
export function Personalise() {
  const [names, setNames] = useState("Salma & Yassine");
  const [date, setDate] = useState("12 · 06 · 2027");

  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className="space-y-5">
        <div>
          <label
            htmlFor="noms"
            className="block text-sm tracking-wide text-cassis uppercase"
          >
            Noms ou événement
          </label>
          <input
            id="noms"
            value={names}
            maxLength={28}
            onChange={(e) => setNames(e.target.value)}
            className="mt-2 w-full border-b-2 border-cassis/40 bg-transparent py-2 font-display text-2xl focus:border-cassis focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="date-etiquette"
            className="block text-sm tracking-wide text-cassis uppercase"
          >
            Date sur l’étiquette
          </label>
          <input
            id="date-etiquette"
            value={date}
            maxLength={16}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 w-full border-b-2 border-cassis/40 bg-transparent py-2 font-display text-2xl focus:border-cassis focus:outline-none"
          />
        </div>
        <p className="text-sm text-encre/70">
          Aperçu indicatif. L’étiquette définitive est validée avec vous avant
          production.
        </p>
      </div>

      <div
        aria-live="polite"
        className="mx-auto flex aspect-[3/4] w-full max-w-xs flex-col items-center justify-center bg-cassis p-8 text-center text-ivoire shadow-xl"
      >
        <span className="font-script text-4xl text-laiton-clair">
          Maison Fayla
        </span>
        <span className="mt-8 break-words font-display text-3xl leading-tight">
          {names || "Votre nom"}
        </span>
        <span className="mt-4 h-px w-16 bg-laiton" aria-hidden="true" />
        <span className="mt-4 text-sm tracking-[0.25em] uppercase">
          {date || "Votre date"}
        </span>
      </div>
    </div>
  );
}
