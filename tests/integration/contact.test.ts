import { expect, it, vi } from "vitest";
import { processContact } from "@/features/contact/process";

const enquiry = {
  name: "Test Sender",
  email: "user@example.com",
  subject: "Engineering work",
  opportunity: "Technical consultation",
  message: "I would like to discuss an engineering role.",
};

it("sends only validated and rate-limited enquiries", async () => {
  const send = vi.fn().mockResolvedValue(true);
  const allow = vi.fn().mockResolvedValue(true);
  expect(
    (await processContact({ ...enquiry, email: "invalid" }, { send, allow }))
      .status,
  ).toBe("invalid");
  expect(allow).not.toHaveBeenCalled();
  expect((await processContact(enquiry, { send, allow })).status).toBe(
    "success",
  );
  expect(send).toHaveBeenCalledWith(enquiry);
});
it("keeps missing configuration, limits and provider failure distinct", async () => {
  const send = vi.fn().mockResolvedValue(false);
  expect((await processContact(enquiry)).status).toBe("unavailable");
  expect(
    (await processContact(enquiry, { allow: async () => false, send })).status,
  ).toBe("limited");
  expect(send).not.toHaveBeenCalled();
  expect(
    (await processContact(enquiry, { allow: async () => true, send })).status,
  ).toBe("failed");
  expect(
    (
      await processContact(enquiry, {
        allow: async () => {
          throw new Error("Redis unavailable");
        },
        send,
      })
    ).status,
  ).toBe("failed");
});
