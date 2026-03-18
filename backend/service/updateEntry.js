const { saveEntries, LoadEntries } = require("../utils/helper");

function updateEntry(prompt) {
    const id = Number(prompt('Enter entry ID to update: '));

    const entries = LoadEntries().map(entry => {
        if (entry.id === id) {
            const newTitle = prompt('Enter new title: ');
            const newContent = prompt('Enter new content: ');
            return { ...entry, title: newTitle, content: newContent };
        }
        return entry;
    });

    saveEntries(entries);
    console.log('Entry updated successfully.');
}

module.exports = { updateEntry };