const { LoadEntries } = require("../utils/helper");


function viewEntries() {
    const entries = LoadEntries();

    if (entries.length === 0) {
        console.log('No entries found.');
        return;
    }

    entries.forEach(e => {
        console.log(e)
    });
}

module.exports = {
    viewEntries
}