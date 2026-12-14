# Notes App

A simple command-line notes application built with Node.js, npm, ES modules, the file system (`fs`), and JSON.

## Requirements

- Node.js and npm installed on your computer.
- A terminal (Command Prompt, PowerShell, or VS Code terminal).

## Setup

1. Extract the ZIP file.
2. Open the extracted `notes-app` folder in VS Code.
3. Open the VS Code terminal: **Terminal → New Terminal**.
4. Confirm that the terminal is inside the `notes-app` folder.
5. Install the project dependency:

   ```bash
   npm install
   ```

## Run the app

Add a note:

```bash
npm start add "Learn Node.js file system"
```

List all saved notes:

```bash
npm start list
```

Remove a note by its displayed number:

```bash
npm start remove 1
```

You can also run the program directly with Node:

```bash
node index.js list
```

## How it works

- `index.js` reads the command and note text from `process.argv`.
- `storage.js` exports `loadNotes()` and `saveNotes()`.
- `loadNotes()` checks whether `notes.json` exists, reads it, and converts JSON text into a JavaScript array with `JSON.parse()`.
- `saveNotes()` converts the array into JSON text with `JSON.stringify()` and writes it to `notes.json`.
- `dayjs` supplies the date and time recorded when a note is added.
- `notes.json` is created automatically when you add your first note.
- `.gitignore` prevents the `node_modules` folder from being tracked by Git.

## Project files

```text
notes-app/
├── index.js
├── storage.js
├── package.json
├── package-lock.json   (created by npm install)
├── .gitignore
├── README.md
└── notes.json          (created automatically after adding a note)
```

## Git commands (optional class submission)

Run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build Node.js notes app"
```

If you have created a GitHub repository, connect it and push:

```bash
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your own repository URL.
