# Unlmtd Brands

Unlmtd Brands LLC's website uses the Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3, and Heroicons. Its pages are prerendered. The standard Next.js production server and Netlify's automatic Next.js adapter preserve image optimization. Node.js 24 and npm are used for local and Netlify builds.

## Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:4028](http://localhost:4028). A production build downloads Manrope and Fraunces from Google Fonts through `next/font` and serves the resulting font files from the site.

```sh
npm run lint
npm run build
npm run type-check
npm start
```

The production server also uses port 4028. Next.js checks types during the build. The standalone type check also reads the generated route types when available.

## Routes and integrations

| Route | Behavior |
| --- | --- |
| `/` | Home, product cards, Mission, Philosophy, About, and email contact. Includes responsive navigation, scroll reveals, and hover effects. |
| `/privacy-policy` | Privacy Policy |
| `/terms-of-service` | Terms of Service |
| `/robots.txt`, `/sitemap.xml` | Search engine metadata |
| Unmatched paths | Custom 404 with Back and Home controls |

Product links go to the Mental Reps App Store listing and the MindFULL Athlete and FREEBEING YouTube channels. Contact uses `mailto:hello@unlmtdpotential.com`. There are no application API routes, database, authentication, payments, or contact form. The privacy policy contains an existing reference to a contact form. The page copy was preserved. Rocket analytics and editor scripts were removed, so analytics continuity is outside this migration.

## Environment

No secrets are required. `NEXT_PUBLIC_SITE_URL` is an optional **public** HTTPS origin for the site's metadata, sitemap, and robots file. Set it in Netlify's production build environment after choosing the primary custom domain. For the initial deploy the site uses Netlify's `URL`. Branch deploys and Deploy Previews use `DEPLOY_PRIME_URL` when available. Local builds default to `http://localhost:4028`.

The original Rocket export's environment file is retained locally as `.env.rocket-backup`. Next.js does not load it and Git ignores it. Leave its unused Supabase, Stripe, analytics, advertising, and AI provider values out of Netlify. Rotate any live private credentials that were shared outside their intended storage. Commit `.env.example` and `package-lock.json`.

## Deployment after approval

1. Create a dedicated empty GitHub repository in your account, for example `unlmtd-brands-website`. From this directory, initialize Git, inspect what will be committed, and push to that repository.

   ```sh
   git init -b main
   git add .
   git diff --cached --name-only
   git diff --cached --stat
   git commit -m "Prepare Unlmtd Brands for independent hosting"
   git remote add origin https://github.com/YOUR-ACCOUNT/unlmtd-brands-website.git
   git push -u origin main
   ```

   Confirm the staged list includes the lockfile and `.env.example` and excludes the Rocket environment backup, dependency directory, and build output.

2. In Netlify, choose **Add new project → Import a Git repository → GitHub**. Select only the new Unlmtd Brands repository. Choose `main` and leave the base directory at the repository root. `netlify.toml` provides `npm run lint && npm run build && npm run type-check` and publishes `.next`. Netlify detects Next.js and installs its adapter automatically. The `.nvmrc` selects Node 24.
3. Publish to the Netlify-provided hostname. Verify the home and legal pages, a missing URL, desktop and mobile navigation, images and fonts, App Store and YouTube links, email link, and the origin in robots, sitemap, and Open Graph metadata.
4. After separate DNS approval, add the confirmed Unlmtd Brands domain in Netlify and set the primary hostname. Save the existing DNS records for rollback. Use Netlify's **Pending DNS verification** instructions for that project to update website records at the current DNS provider. Preserve mail and other unrelated records. Set the production build variable `NEXT_PUBLIC_SITE_URL` to the primary HTTPS origin and redeploy.
5. Verify the primary and alternate hostnames, HTTPS, and the same smoke checks on the custom domain. Keep Rocket hosting available until the cutover is verified. If cutover fails, restore the previous website DNS records.

[Netlify repository deployment](https://docs.netlify.com/start/quickstarts/deploy-from-repository/) · [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) · [External DNS setup](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
