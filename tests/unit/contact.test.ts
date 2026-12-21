import { expect, it } from "vitest";
import { contactSchema } from "@/features/contact/schema";

export const enquiry = {
  name: "Test Sender",
  email: "user@example.com",
  subject: "Engineering work",
  opportunity: "Technical consultation",
  message: "I would like to discuss an engineering role.",
  website: "",
};

it("normalises contact details", () => {
  expect(contactSchema.parse({ ...enquiry, name: " Test Sender " }).name).toBe(
    "Test Sender",
  );
});
it("rejects excessive input, spam honeypot values and invalid email fields", () => {
  expect(
    contactSchema.safeParse({ ...enquiry, website: "https://example.com" })
      .success,
  ).toBe(false);
  expect(
    contactSchema.safeParse({
      ...enquiry,
      email: "unknown",
      message: "x".repeat(3001),
    }).success,
  ).toBe(false);
  expect(
    contactSchema.safeParse({ ...enquiry, subject: "Subject\r\nOther header" })
      .success,
  ).toBe(false);
});
