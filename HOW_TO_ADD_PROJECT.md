# How to add a project

You only need a web browser and your GitHub account. No code, no paid tools, no AI assistant.

**One project = one folder** inside [`projects`](projects). The folder holds one text file named `index.md` and your screenshots.

```
projects/
  invoice-parser/          the folder name becomes the web address
    index.md               the project text
    1-workflow.png         screenshots, in the order you want them
    2-slack-message.png
```

## Before you start

Check every screenshot. Crop or cover other people's names, email addresses, phone numbers, chat lists, API keys and webhook addresses. This repository is public, and old versions stay visible even after you delete a file.

## Step 1: Create the project file

1. Open [PROJECT_TEMPLATE.md](PROJECT_TEMPLATE.md) and click the **Copy raw file** button (two small squares, top right of the file).
2. Open [this new file page](https://github.com/jayaprakaashv07/jayaprakaashv07.github.io/new/main?filename=projects/my-project/index.md). You can also open the `projects` folder and choose **Add file**, then **Create new file**.
3. In the file name box, change `my-project` to your project name. Use small letters, numbers and hyphens, for example `projects/invoice-parser/index.md`. Typing `/` creates the folder. Change only the project name. If you paste a full path in front of the text that is already there, the file ends up in the wrong place, so read the whole path once before you commit.
4. Paste the template and replace the example text.
5. Click **Commit changes**. Keep **Commit directly to the main branch** selected, then click **Commit changes** again.

If you are not ready to show it, set `draft: true`. Change it to `false` later.

## Step 2: Upload the screenshots

1. Open your new folder, for example `projects/invoice-parser`.
2. Click **Add file**, then **Upload files**.
3. Drag the pictures in (png, jpg or webp), keep **Commit directly to the main branch** selected, and click **Commit changes**.

Every picture in the folder appears on the project page, sorted by file name. The caption comes from the file name, so `2-slack-message.png` becomes "Slack message". The first picture is also the card picture.

## Step 3: Wait and check

1. Open the [Actions page](https://github.com/jayaprakaashv07/jayaprakaashv07.github.io/actions). A yellow dot means it is working, a green tick means the website is updated. This usually takes one to three minutes.
2. Open [your project library](https://jayaprakaashv07.github.io/projects/) and refresh the page. A browser can show the old page for up to 10 minutes. Press Ctrl + F5 to see the new one sooner.

These parts update by themselves: the library, the project page, search, the category, technology and level filters, every project count, the project list on the home page, the web resume page and the sitemap.

## If you see a red cross

The website stays as it was. Nothing is broken for visitors.

1. Click the failed run, then **build**. The message names the file and the problem.
2. Open that file, click the pencil, fix it and commit again.

| Message | What to do |
| --- | --- |
| `title: is missing or is not text` | Fill in that field |
| `category: must be one of …` | Use one of the listed words exactly |
| `Unrecognized key` | A field name is misspelt. Compare it with the template |
| `Line 12 cannot be read` | Put that text in `"double quotes"` |
| `The picture … is not in the folder` | Check the file name, including capital letters |
| `This folder has no index.md` | The project file must be named `index.md` and sit directly in the project folder. The message shows where your file is. Open it, click the pencil, and correct the path in the name box |
| `cannot be read` | Check that line. Every field needs a space after its colon (`difficulty: beginner`), and text with a colon needs "double quotes" |
| `This looks like it contains a secret key` | Delete the key from the file and cancel it where you created it |

## Other changes

| I want to | Do this |
| --- | --- |
| Edit a project | Open its `index.md`, click the pencil, commit |
| Show it near the top of the lists | Set `featured: true` and choose an `order` number. The lowest number is the large project on the home page |
| Stop featuring it | Set `featured: false` |
| Hide it | Set `draft: true` |
| Remove it | Open the folder, click the three dots, then **Delete directory** |
| Show the steps on the card, not a picture | Add the line `cover: flow` |
| Add two videos | Write `loom: ["https://first-link", "https://second-link"]` |
| Link to runnable code that is not on GitHub | Add `code: "https://…"` under `links` |
| Add a category | Add a line to [`projects/_categories.json`](projects/_categories.json) |
| Write my own picture captions | Add the block below to `index.md` |

```yaml
images:
  - src: ./1-workflow.png
    alt: "Describe the picture for someone who cannot see it"
    caption: "Short caption."
```

When you use this block, only the listed pictures are shown.

## Update your resume

The **Download Resume** button opens `public/resume/Jayaprakaash-V-Resume.pdf`. To replace it, open [`public/resume`](public/resume), choose **Add file**, then **Upload files**, and upload a PDF with exactly that name.

The text on the web resume page comes from `src/data/profile.ts` and your featured projects. The PDF does not change by itself, so upload a new one when they differ.
