"use server";

import { processContact } from "./process";
import { contactTransport } from "./transport";

export async function sendContact(input: unknown) {
  return processContact(input, contactTransport());
}
