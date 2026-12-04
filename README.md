Chopper

Chopper is a browser-based workspace for translating text one sentence at a time. It splits your source text into sentences, gives each one its own translation box, and saves your progress in the browser as you type.

You write the translations yourself. Chopper does not machine-translate.

Features
Two ways to add text: upload a .txt file, or type or paste it directly
Automatic sentence splitting using Sentence Boundary Detection (sbd)
Side-by-side context: each source sentence sits above its translation box
Copy Source: fill a translation box with the original sentence, then edit it
Auto-save: translations are stored in localStorage on every change
Resume: reopen the app and continue where you left off
Download: export the translated text as a file
How to use
Upload a .txt file and click Submit, or click Type, enter your text and click Submit.
Enter a translation under each sentence.
Click Download to save the result.

When you return, choose Yes to resume the saved work or No to delete it and start over.

Getting started

You need Node.js and npm.

bash
git clone https://github.com/sugiyak/chopper.git
cd chopper
npm install
npm run dev

Then open http://localhost:3000.

Command	Description
npm run dev	Start the development server
npm run build	Create a production build
npm start	Serve the production build
npm run lint	Run ESLint
Tech stack
Next.js 13 (Pages Router) and React 18
TypeScript
Tailwind CSS with shadcn/ui components
sbd for sentence detection
Project structure
pages/index.tsx                  Home page and shared file state
components/resumePrevious.tsx    Offers to resume saved work
components/newFile.tsx           Switches between input and translation views
components/fileSubmittion.tsx    Upload and typing options
components/fileUploadButton.tsx  .txt file upload
components/directInput.tsx       Direct text entry
components/translationForm.tsx   Sentence-by-sentence editor and download
lib/sbd.ts                       Splits text into sentence objects
lib/context.ts                   Shared types and React context
Current limitations
Only one document is saved at a time, and only in the current browser.
Downloaded translations are joined with spaces, so paragraph breaks are not preserved.
The download contains translations only, and uses the source file's name (typed_text for typed input).
To start a new document, reload the page and choose No.
Only .txt files are supported.
