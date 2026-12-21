import { createHmac } from "node:crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { Resend } from "resend";
import type { ContactTransport } from "./process";

export function contactConfig() {
  const {
    RESEND_API_KEY: apiKey,
    CONTACT_FROM_EMAIL: from,
    CONTACT_TO_EMAIL: to,
    UPSTASH_REDIS_REST_URL: url,
    UPSTASH_REDIS_REST_TOKEN: token,
    CONTACT_RATE_LIMIT_SECRET: secret,
  } = process.env;
  return apiKey && from && to && url && token && secret
    ? { apiKey, from, to, url, token, secret }
    : undefined;
}

export function contactTransport(): ContactTransport | undefined {
  const config = contactConfig();
  if (!config) return undefined;
  const { apiKey, from, to, url, token, secret } = config;
  const redis = new Redis({ url, token });
  const prefix = `portfolio:contact:${process.env.VERCEL_ENV || process.env.NODE_ENV}`;
  const limiter = new Ratelimit({
    redis,
    prefix,
    limiter: Ratelimit.slidingWindow(3, "1 h"),
    timeout: 0,
  });
  const global = new Ratelimit({
    redis,
    prefix: prefix + ":global",
    limiter: Ratelimit.slidingWindow(30, "1 h"),
    timeout: 0,
  });
  const resend = new Resend(apiKey);
  return {
    async allow(email) {
      const id = createHmac("sha256", secret)
        .update(email.toLowerCase())
        .digest("hex");
      return (
        (await global.limit("submissions")).success &&
        (await limiter.limit(id)).success
      );
    },
    async send({ name, email, subject, opportunity, message }) {
      const { data, error } = await resend.emails.send({
        from,
        to,
        replyTo: email,
        subject: `Portfolio enquiry: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nOpportunity: ${opportunity}\n\n${message}`,
      });
      return !error && Boolean(data?.id);
    },
  };
}
