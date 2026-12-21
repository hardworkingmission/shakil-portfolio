import { contactSchema, type ContactResult, type ContactInput } from "./schema";

export type ContactTransport = {
  allow: (email: string) => Promise<boolean>;
  send: (message: ContactInput) => Promise<boolean>;
};

export async function processContact(
  input: unknown,
  transport?: ContactTransport,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success)
    return {
      status: "invalid",
      message: "Check your contact details and the message, then try again.",
    };
  if (!transport)
    return {
      status: "unavailable",
      message: "Email delivery is unavailable. Please reach out on LinkedIn.",
    };
  try {
    if (!(await transport.allow(parsed.data.email))) {
      return {
        status: "limited",
        message:
          "The contact form has reached its sending limit. Please try again later or reach out on LinkedIn.",
      };
    }
    if (await transport.send(parsed.data))
      return {
        status: "success",
        message: "Your message was accepted for delivery.",
      };
  } catch {
    return {
      status: "failed",
      message:
        "Message delivery could not be confirmed. Please reach out on LinkedIn.",
    };
  }
  return {
    status: "failed",
    message:
      "Message delivery could not be confirmed. Please reach out on LinkedIn.",
  };
}
