# How the site goes online

**Vercel publishes each push to `main` by itself**, through its connection to this repository, at https://ask-marcel-landing-page.vercel.app. It also builds a preview for each pull request, which only people with access to the Vercel project can open. It does not wait for the checks. GitHub does: `main` takes only a pull request with green `gates`, so a red change does not go online.

To go back, promote the last good deployment in Vercel, then revert the change on `main`.

`vercel.json` holds the short download addresses, for example `/download/win-x64`. They go to the downloads part of the page until a file is released, and `src/lib/release/vercel-config.test.ts` keeps them equal to the buttons on the page.

## The count of visits

`src/page/visit-count.tsx` puts Vercel Web Analytics and Speed Insights on the page. `app/page.tsx` holds it, because in the layout it would cost 4 KB more JavaScript. They are only in the build that Vercel makes for production (`VERCEL_ENV` is `production`): a local build, a test and a preview send nothing. Each address goes out with no query and no anchor. In the Vercel project, turn on **Analytics** and keep "Enable access to System Environment Variables" on, then deploy again.

## The address of the site

The canonical address, the sitemap and the picture for shared links use `https://www.ask-marcel.com`. That address shows this site since 28 December 2026. `https://ask-marcel.com` goes to it with a 308 redirect. Both domains are in the Vercel project, and their DNS records are those that Vercel gives. The name servers changed on that day, so some networks can still reach the old page of the domain registrar for up to two days.

## The spare way: CI deploys after the gates

The jobs `preview` and `production` in `.github/workflows/ci.yml` are skipped. Use them only if Vercel must not publish by itself. In this order:

1. In the GitHub settings, make the environments `preview` and `production`, each with a secret `VERCEL_TOKEN` of its own. The owner types the secrets.
   - Restrict `production` to the branch `main` ("Deployment branches and tags", "Selected branches"). Without this, any branch of this repository can change the workflow and read the token.
   - Make two tokens, with the narrowest scope and an end date. A branch can always read the one of `preview`.
2. Set the repository variables `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.
3. Land `"git": { "deploymentEnabled": false }` in `vercel.json`, with its test, and right after it set the variable `DEPLOY_ENABLED` to `true`. Without the first part each push is published twice. Without the second part nothing is published.
