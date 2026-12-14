import { loadNotes, saveNotes } from "./storage.js";
import dayjs from "dayjs";

const command = process.argv[2];
const notes = loadNotes();

if (command === "add") {
    const text = process.argv.slice(3).join(" ").trim();

    if (!text) {
        console.log('Please provide a note. Example: npm start add "Study Node.js"');
    } else {
        notes.push({
            text,
            date: dayjs().format("DD MMMM YYYY"),
            time: dayjs().format("hh:mm A")
        });

        saveNotes(notes);
        console.log("Note added successfully!");
    }
} else if (command === "list") {
    if (notes.length === 0) {
        console.log("No notes found. Add your first note.");
    } else {
        console.log("\\nYour Notes:\\n");

        notes.forEach((note, index) => {
            // The fallback also allows older notes saved as plain strings.
            const noteText = typeof note === "string" ? note : note.text;
            const noteDate = typeof note === "string" ? "Date not available" : note.date;
            const noteTime = typeof note === "string" ? "" : note.time;

            console.log(`${index + 1}. ${noteText}`);
            console.log(`   Date: ${noteDate}${noteTime ? ` | Time: ${noteTime}` : ""}\\n`);
        });
    }
} else if (command === "remove") {
    const noteNumber = Number(process.argv[3]);

    if (!Number.isInteger(noteNumber) || noteNumber < 1 || noteNumber > notes.length) {
        console.log(`Invalid note number. Enter a number between 1 and ${notes.length}.`);
    } else {
        const removedNote = notes.splice(noteNumber - 1, 1)[0];
        saveNotes(notes);
        const removedText = typeof removedNote === "string" ? removedNote : removedNote.text;
        console.log(`Removed: ${removedText}`);
    }
} else {
    console.log("\\nWelcome to Notes App!");
    console.log("\\nAvailable commands:");
    console.log('  npm start add "Your note"  - Add a note');
    console.log("  npm start list             - Display all notes");
    console.log("  npm start remove 1         - Remove note number 1");
}
