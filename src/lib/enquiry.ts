import { occasions, type OccasionId } from "./content";

export type Enquiry = {
  name: string;
  email: string;
  occasion: OccasionId;
  eventDate: string; // YYYY-MM-DD
  quantity: number;
  message: string;
};

export type ValidationResult =
  | { ok: true; value: Enquiry }
  | { ok: false; errors: Partial<Record<keyof Enquiry, string>> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const occasionIds = occasions.map((o) => o.id) as string[];

/** Validates untrusted input. Used by the API route (server) and the form (client). */
export function validateEnquiry(
  input: unknown,
  today = new Date(),
): ValidationResult {
  const raw = (input ?? {}) as Record<string, unknown>;
  const errors: Partial<Record<keyof Enquiry, string>> = {};

  const name = String(raw.name ?? "").trim();
  const email = String(raw.email ?? "").trim();
  const occasion = String(raw.occasion ?? "");
  const eventDate = String(raw.eventDate ?? "");
  const quantity = Number(raw.quantity);
  const message = String(raw.message ?? "").trim();

  if (name.length < 2 || name.length > 80)
    errors.name = "Indiquez votre nom (2 à 80 caractères).";
  if (!EMAIL.test(email) || email.length > 120)
    errors.email = "Indiquez une adresse e-mail valide.";
  if (!occasionIds.includes(occasion))
    errors.occasion = "Choisissez une occasion.";

  const date = /^\d{4}-\d{2}-\d{2}$/.test(eventDate)
    ? new Date(`${eventDate}T00:00:00Z`)
    : null;
  const startOfToday = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  if (!date || Number.isNaN(date.getTime()) || date.getTime() < startOfToday) {
    errors.eventDate = "Choisissez une date à venir.";
  }

  if (!Number.isInteger(quantity) || quantity < 10 || quantity > 2000) {
    errors.quantity = "Indiquez une quantité entre 10 et 2000 flacons.";
  }
  if (message.length > 1000)
    errors.message = "Message trop long (1000 caractères maximum).";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      name,
      email,
      occasion: occasion as OccasionId,
      eventDate,
      quantity,
      message,
    },
  };
}
