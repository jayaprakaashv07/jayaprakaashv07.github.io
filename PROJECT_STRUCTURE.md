# Project structure

| Path | What it holds | Edit it when |
| --- | --- | --- |
| `projects/` | One folder per project: text and pictures | You add or change a project |
| `projects/_categories.json` | The category names | You need a new category |
| `src/data/profile.ts` | Name, links, skills, education, learning journey | Your details change |
| `src/pages/index.astro` | Home page, with the About and contact text | You reword those sections |
| `src/components/Film.astro` | The opening scenes of the home page: their words and portrait | You reword a scene |
| `src/scripts/film.ts` | Draws the light trail and moves between the scenes | Rarely |
| `public/resume/` | The resume PDF | You have a new resume |
| `src/content.config.ts` | The fields a project can have, and their rules | You want a new field |
| `src/lib/projects.ts` | Reads, sorts and prepares the projects | Rarely |
| `src/pages/projects/` | The library and the project page | Rarely |
| `src/components/` | Reusable parts: project card, steps, workflow map | Rarely |
| `src/layouts/Base.astro` | Menu, footer and SEO tags | Rarely |
| `src/styles/global.css` | Colours, type and spacing | Rarely |
| `src/data/lead-map.ts`, `lead-workflows.json` | The interactive map of the lead automation system | That system changes |
| `scripts/` | The checks and the resume PDF maker | Rarely |
| `.github/workflows/deploy.yml` | Automatic publishing | GitHub asks for newer versions |

## How a project reaches the website

```
projects/<name>/index.md
  -> scripts/check-projects.mjs   file names, pictures, secrets, readable fields
  -> src/content.config.ts        every field has a valid value
  -> src/lib/projects.ts          sorting and pictures
  -> library, project page, filters, counts, home page, resume page, sitemap
  -> scripts/check-site.mjs       every internal link and file exists
  -> GitHub Pages
```

Project text is stored once. No page contains a typed project count or its own copy of a project.

## Decisions

- **Astro, no database or CMS.** The site is plain files, so there is nothing to pay for, log in to or keep running.
- **Projects sit in a top-level folder.** They are easy to find on GitHub and separate from the code.
- **Strict fields.** A misspelt field stops the build, so a mistake never reaches the website silently.
- **Fonts are part of the site.** Nothing loads from another company's server.
- **The repository is named `jayaprakaashv07.github.io`.** GitHub then serves it from the root address, so every link stays short.

If you rename or remove a project that `src/data/profile.ts` mentions, its link disappears from the home page and nothing breaks.
