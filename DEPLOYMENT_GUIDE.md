# Deployment guide

The website is hosted free on GitHub Pages at https://jayaprakaashv07.github.io.

## How publishing works

Every commit to the `main` branch starts the [Publish website](.github/workflows/deploy.yml) workflow in GitHub Actions:

1. It installs the exact package versions in `package-lock.json`.
2. It checks every project file and builds the site.
3. It checks that every internal link and picture exists.
4. It publishes the result.

If a step fails, the last working website stays online.

To publish again without a change, open [Actions](https://github.com/jayaprakaashv07/jayaprakaashv07.github.io/actions/workflows/deploy.yml) and click **Run workflow**.

## Settings this depends on

| Setting | Where | Value |
| --- | --- | --- |
| Repository visibility | Settings, General, Danger Zone | Public. Free GitHub Pages does not work for private repositories |
| Pages source | Settings, Pages, Build and deployment | GitHub Actions |
| Repository name | Settings, General | `jayaprakaashv07.github.io`. This exact name gives the short address |

No keys, passwords or paid services are used.

## Problems

| What you see | What to do |
| --- | --- |
| The **build** job is red | Open it and read the message. [HOW_TO_ADD_PROJECT.md](HOW_TO_ADD_PROJECT.md) lists the common ones |
| The **publish** job is red | Check the Pages source in the table above, then click **Re-run failed jobs** |
| The **publish** job is skipped | The repository is private. Make it public, then click **Run workflow** |
| All green, but the old page shows | Browsers keep pages for up to 10 minutes. Refresh with Ctrl + F5 or wait |
| A red run called **pages build and deployment** | This is GitHub's older publishing method, not this workflow. Set the Pages source in the table above to GitHub Actions and it stops |
| A change went wrong | Open the commit, copy the old text back into the file and commit |

To get an email when a run fails, open [notification settings](https://github.com/settings/notifications), find **System**, then **Actions**, choose **Email** and **Only notify for failed workflows**, and save.

## Keep it working for years

- GitHub retires old versions of its actions and of Node.js from time to time and shows a warning on the workflow run first. When that happens, raise the numbers after `@v` or after `node-version` in `.github/workflows/deploy.yml`.
- You do not need to update packages to add projects. The versions are locked.

## Use your own domain later

1. Buy a domain and add it under Settings, Pages, Custom domain. GitHub shows the DNS records to create.
2. Change the address in `astro.config.mjs`.
3. Make a new resume PDF, because its project links contain the address.

## Move to another host

`npm run build` writes a plain website into `dist/`. Any static host can serve that folder. Set the new address in `astro.config.mjs` first.

The earlier version at https://jayaprakaash-portfolio.netlify.app is a separate copy. It does not update from this repository.
