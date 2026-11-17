import { describe, expect, it } from "vitest";
import { validateEnquiry } from "../src/lib/enquiry";

const today = new Date("2026-11-17T10:00:00Z");
const valid = {
  name: "Salma Benali",
  email: "salma.benali@example.be",
  occasion: "mariage",
  eventDate: "2027-06-12",
  quantity: 120,
  message: "Notes de fleur d’oranger, étiquette Salma & Yassine.",
};

describe("validateEnquiry", () => {
  it("accepts a complete, realistic enquiry", () => {
    expect(validateEnquiry(valid, today).ok).toBe(true);
  });

  it("rejects a past date, a bad email and a tiny quantity", () => {
    const r = validateEnquiry(
      { ...valid, eventDate: "2026-01-01", email: "nope", quantity: 3 },
      today,
    );
    expect(r.ok).toBe(false);
    if (!r.ok)
      expect(Object.keys(r.errors).sort()).toEqual([
        "email",
        "eventDate",
        "quantity",
      ]);
  });

  it("rejects unknown occasions", () => {
    expect(validateEnquiry({ ...valid, occasion: "x" }, today).ok).toBe(false);
  });
});
