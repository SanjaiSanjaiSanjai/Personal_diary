const { LoadEntries, saveEntries } = require("../utils/helper");

function createEntry(prompt) {
    const title = prompt('Enter entry title: ');
    const content = prompt('Enter entry content: ');

    const entry = LoadEntries();
    const newEntry = {
        id: Date.now(),
        title,
        content,
        createdAt: new Date().toLocaleString()
    }
    entry.push(newEntry);
    saveEntries(entry)

    console.log('Entry created successfully!');
}

module.exports = {
    createEntry
}