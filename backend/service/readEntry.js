const { LoadEntries } = require("../utils/helper");

function readEntry(prompt) {
    const id = Number(prompt('Enter entry ID to read: '));

    const entry = LoadEntries().find(e => e.id === id);

    if (entry) {
        console.log(`\nTitle: ${entry.title}\nContent: ${entry.content}\n`);
    } else {
        console.log('Entry not found.');
    }
}

module.exports = { readEntry };