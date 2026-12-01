# Alamo City Designs

The public website and client portal use React, Vite and Supabase. Run `npm ci`, then `npm run dev` to edit locally. Run `npm run build` to generate the deployable site in `dist/`. Use `npm run preview` to review it locally.

Deploy the contents of `dist/` at the web root. Configure the host to serve existing files directly and return index.html for application routes. Preserve the current Supabase project configuration. Before changing DNS, verify article deep links, contact forms, sign-in redirects, client portal access and TREC images on the target host.

The Supabase functions for property parsing/enrichment, email delivery and webhook verification, and site analytics still use Lovable services. Keep those integrations active until replacement providers have been configured and tested.
