# Deployment

1. After owner approval, initialise or connect the intended GitHub repository and push only the planned project files. The supplied résumé and local audit outputs are ignored.
2. Import the repository into Vercel with the Next.js preset and Node 24. Use `npm ci` and the repository build script. Establish a protected preview for review.
3. Verify the sender domain in Resend and configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`. Configure the Redis REST URL and token and a unique strong `CONTACT_RATE_LIMIT_SECRET`. Verify email delivery from an approved preview.
4. Configure Vercel Analytics and Speed Insights before setting `NEXT_PUBLIC_ANALYTICS=true`. Review the privacy page in that configuration.
5. With approval, add the custom domain in Vercel, set DNS records as instructed there, verify the certificate and redirect alternative domains to the canonical HTTPS origin. Set `SITE_URL` and `SITE_INDEXING=true` for production.
6. Check the live canonical URLs and metadata, then verify domain ownership in Search Console and submit `/sitemap.xml`.
7. To roll back, promote the previous verified deployment and restore the corresponding environment configuration if needed.
