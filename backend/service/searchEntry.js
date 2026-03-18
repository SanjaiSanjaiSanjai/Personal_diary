const { LoadEntries } = require("../utils/helper");

function searchEntry(prompt) {
    const keyword = prompt('Enter keyword to search: ').toLowerCase();
    const entries = LoadEntries().filter(e => e.title.toLowerCase().includes(keyword) || e.content.toLowerCase().includes(keyword));

    if (entries.length > 0) {
        console.log(entries);
    }
    else {
        console.log('No entries found with the given keyword.');
    }
}

module.exports = { searchEntry };