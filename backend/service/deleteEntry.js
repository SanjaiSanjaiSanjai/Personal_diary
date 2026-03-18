const { LoadEntries, saveEntries } = require("../utils/helper");

function deleteEntry(prompt) {
    const id = Number(prompt('Enter entry ID to delete: '));

    const entries = LoadEntries().filter(e => e.id !== id);
    saveEntries(entries);
    console.log('Entry deleted successfully.');

}

module.exports = { deleteEntry };