# Chopper

Chopper is a browser-based workspace for translating text one sentence at a time. It splits your source text into sentences, gives each one its own translation box, and saves your progress in the browser as you type.

You write the translations yourself. Chopper does not machine-translate.

**[Try it live](https://sugiyak.github.io/chopper/)**. No installation or account needed.

## Features

- **Two ways to add text:** upload a `.txt` file, or type or paste it directly
- **Continue saved work:** import a CSV exported from Chopper to pick up where you left off, on any computer
- **Automatic sentence splitting** using Sentence Boundary Detection ([`sbd`](https://www.npmjs.com/package/sbd))
- **Side-by-side context:** each source sentence sits above its translation box
- **Copy source text:** fill a translation box with the original sentence, then edit it
- **Auto-save:** translations are stored in `localStorage` on every change
- **Resume:** reopen the app and continue where you left off
- **Two export formats:** TXT for the finished translation, CSV for source and translation pairs
- **Start New File:** clear the current document, after a confirmation, and begin another
- **Dark mode:** follows your device setting, with a toggle in the top-right corner that remembers your choice

## How to use

1. Open [Chopper](https://sugiyak.github.io/chopper/).
2. Upload a `.txt` file (or a Chopper `.csv` to continue earlier work) and click **Start translating**, or click **Type or paste text**, enter your text and click **Start translating**.
3. Enter a translation under each sentence.
4. Click **Download TXT** or **Download CSV** to save the result.
5. To translate something else, click **Start New File**. This deletes the current translation, so download it first.

When you return, choose **Resume** to continue the saved work or **Start over** to delete it.

## Export formats

| Format | Contents | File name |
| ------ | -------- | --------- |
| TXT | Translations only, with blank-line paragraph breaks | `<name>_translated.txt` |
| CSV | `source`, `translation` and `new_paragraph` columns, one sentence per row | `<name>_translated.csv` |

`<name>` is the uploaded file's name without `.txt`, or `typed_text` for typed input.

CSV files can be imported again. Any CSV with a source column first and a translation column second works; `new_paragraph` (`1` or `0`) is optional and keeps paragraph breaks.

## Running locally

You need [Node.js](https://nodejs.org/) and npm.

```bash
git clone https://github.com/sugiyak/chopper.git
cd chopper
npm install
npm run dev
```

Then open <http://localhost:3000/chopper>.

| Command         | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Export the static site to `out/` |
| `npm run lint`  | Run ESLint                       |

## Deployment

Chopper is a static Next.js export hosted on GitHub Pages. Every push to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds and publishes the site.

## Tech stack

**Languages:** TypeScript, JavaScript (config), CSS, YAML (CI workflow)

**Frameworks and libraries**

- [Next.js 13](https://nextjs.org/) (Pages Router, static export) and React 18
- [Tailwind CSS](https://tailwindcss.com/) with `tailwindcss-animate`
- [shadcn/ui](https://ui.shadcn.com/) components, built on [Radix UI](https://www.radix-ui.com/)
- [`sbd`](https://www.npmjs.com/package/sbd) for sentence boundary detection
- [lucide-react](https://lucide.dev/) for icons
- `class-variance-authority`, `clsx` and `tailwind-merge` for styling

**Tools**

- Node.js and npm
- ESLint, PostCSS and Autoprefixer
- GitHub Actions and GitHub Pages

**Browser APIs:** `localStorage` (auto-save), `FileReader` (uploads), `Blob` (downloads)

## Project structure

```
pages/index.tsx                  Home page and shared file state
components/resumePrevious.tsx    Offers to resume saved work
components/newFile.tsx           Switches between input and translation views
components/fileSubmittion.tsx    Upload and typing options
components/fileUploadButton.tsx  .txt file upload
components/directInput.tsx       Direct text entry
components/translationForm.tsx   Sentence editor, exports and new file
components/themeToggle.tsx       Light and dark mode switch
lib/sbd.ts                       Splits text into paragraphs and sentences
lib/csv.ts                       Builds and parses CSV files
lib/context.ts                   Shared types and React context
```

## Current limitations

- Only one document is saved at a time, and only in the current browser.
- Only `.txt` and `.csv` files can be imported.
- Single line breaks, such as in lists, are not preserved in TXT downloads.
- Untranslated sentences are left blank in exports.
