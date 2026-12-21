# Publishing the prototype (Vercel)

Owner: Roman Witalis. Audience: Roman and a few invited people. Budget: 0 PLN (Vercel Hobby plan). The site is static: no database, keys or environment variables.

## What to publish

Publish one committed version that has a current docs/production-readiness.html. Vercel publishes the production branch, which is main unless changed. The P6 work is on p6-oryginal-kandydata, so merge it into main of this fork first, or select that branch as the production branch in the project settings.

## Steps

1. Run `npm ci` and `npm run check` with Node.js 24.
2. Commit and push the checked version.
3. In Vercel, import the GitHub repository. Framework: Vite. Build command: `npm run build`. Output directory: `dist`. Node.js: 24.x. Add no environment variables.
4. Record the commit and the deployment address.
5. Do the smoke check below, then send the link.

## Smoke check (Roman, about 5 minutes, private browser window)

1. The address opens over HTTPS without a Vercel login and shows the pink prototype notice.
2. As Anna Kowalska, apply for AI Product Manager with example text. The application appears in Moje aplikacje.
3. As Karolina Wiśniewska, open Kandydaci. Anna's application is there; move it to W przeglądzie.
4. As Ewa Malinowska, open any candidate and select Porównanie. Both answer versions are shown.
5. Open a CV PDF, then refresh the page. Nothing disappears.
6. Repeat step 1 on a phone.

Roll back if any step fails or a screen stays blank.

## Roll back

- From the second release: Vercel project, Production Deployment, Instant Rollback, previous deployment. On the Hobby plan only the immediately previous deployment is available. New pushes do not go live until you undo the rollback: select Manage on the production deployment and promote the fixed one.
- On the first release there is nothing to roll back to. Do not send the link, or remove the deployment, and fix the problem.
- In Git: revert the faulty commit and push. The last version before these release fixes is 79b395d.
- Visitors' changes are in their own browsers. A rollback does not touch them; both versions use data version 1.

## When something breaks

1. Open the address in a private window and on a phone. If it works, ask the person for the screen name, last click and browser.
2. If it fails for everyone, check the last deployment's build log in Vercel and the Vercel status page.
3. If the last release caused it, roll back. Then reproduce the problem locally with `npm run build` and `npm run preview`.
4. Tell the people who have the link what happened and when to try again.

If one person sees "Coś się zepsuło", they can download their data there and start again.
