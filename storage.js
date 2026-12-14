import fs from "node:fs";

const FILE_NAME = "notes.json";

export function loadNotes() {
    // On the first run, the notes file does not exist yet.
    if (!fs.existsSync(FILE_NAME)) {
        return [];
    }

    const fileContent = fs.readFileSync(FILE_NAME, "utf8");

    // An empty file should behave like an empty notes list.
    if (!fileContent.trim()) {
        return [];
    }

    try {
        const notes = JSON.parse(fileContent);
        return Array.isArray(notes) ? notes : [];
    } catch (error) {
        console.error("Could not read notes.json. Make sure it contains valid JSON.");
        return [];
    }
}

export function saveNotes(notes) {
    const fileContent = JSON.stringify(notes, null, 2);
    fs.writeFileSync(FILE_NAME, fileContent, "utf8");
}
