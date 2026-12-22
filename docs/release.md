# Publishing the prototype (Vercel)

Owner: Roman Witalis. Audience: Roman and a few invited people. Budget: 0 PLN (Vercel Hobby plan). The site is static: no database or secret keys. PostHog (EU, project doroboty-ai) records public page views and clicks.

## Current deployment

- Address: https://doroboty-ai-livid.vercel.app
- Deployed commit: 36fd5bd40abf45ad02eaa44c14cf56d1fc6ed6c1 (branch p6-oryginal-kandydata), 2026-12-22
- Vercel project: doroboty-ai, Hobby plan, account romanwitalis-2437

Share only this address. The addresses of single deployments ask for a Vercel login.

## What to publish

Publish one committed version that has a current docs/production-readiness.html. We deploy from the local project folder with the Vercel CLI. The Vercel project is not connected to the GitHub repository, so a push does not publish anything. The CLI uploads the files in the folder, including uncommitted changes, so deploy only when `git status` is clean. The P6 work is on p6-oryginal-kandydata; main is not used for publishing.

## Steps

1. Run `npm ci` and `npm run check` with Node.js 24.
2. Commit and push the checked version.
3. From the project folder, run `npx vercel deploy --prod`. If the CLI asks for it, sign in with `npx vercel login`. Project settings: framework Vite, build command `npm run build`, output directory `dist`, Node.js 24.x, no Git connection. The Production environment needs `VITE_POSTHOG_PROJECT_TOKEN` (public project token) and `VITE_POSTHOG_HOST` (`https://eu.i.posthog.com`). They are read during the build, so redeploy after changing them. Do not set them locally: tests require a build without external requests.
4. Record the commit and the address under Current deployment.
5. Do the smoke check below, then send the link.

Keep `engines.node` in package.json at `24.x`: Vercel uses it instead of the Node.js version in the project settings.

## Smoke check (Roman, about 5 minutes, private browser window)

1. The address opens over HTTPS without a Vercel login and shows the pink prototype notice.
2. As Anna Kowalska, apply for AI Product Manager with example text. The application appears in Moje aplikacje.
3. As Karolina Wiśniewska, open Kandydaci. Anna's application is there; move it to W przeglądzie.
4. As Ewa Malinowska, open any candidate and select Porównanie. Both answer versions are shown.
5. Open a CV PDF, then refresh the page. Nothing disappears.
6. Without an ad blocker, open the home page and select Zobacz oferty. PostHog, Activity, Live shows a Pageview and an Autocapture event from the production address.
7. Repeat step 1 on a phone.

Roll back if any step fails or a screen stays blank.

## Roll back

- From the second release: Vercel project, Production Deployment, Instant Rollback, previous deployment. On the Hobby plan only the immediately previous deployment is available. After a rollback, a new production deployment may not go live by itself: select Manage on the production deployment and promote the fixed one.
- On the first release there is nothing to roll back to. Do not send the link, or remove the deployment, and fix the problem.
- In Git: revert the faulty commit, push, and deploy again from the folder. The last version before these release fixes is 79b395d.
- Visitors' changes are in their own browsers. A rollback does not touch them; both versions use data version 1.

## When something breaks

1. Open the address in a private window and on a phone. If it works, ask the person for the screen name, last click and browser.
2. If it fails for everyone, check the last deployment's build log in Vercel and the Vercel status page.
3. If the last release caused it, roll back. Then reproduce the problem locally with `npm run build` and `npm run preview`.
4. Tell the people who have the link what happened and when to try again.

If one person sees "Coś się zepsuło", they can download their data there and start again.
