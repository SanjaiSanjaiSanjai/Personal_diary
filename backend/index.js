const prompt = require('prompt-sync')({sigint: true});
const { createEntry } = require('./service/createEntry');
const { viewEntries } = require('./service/viewEntries');
const { readEntry } = require('./service/readEntry');
const { updateEntry } = require('./service/updateEntry');
const { deleteEntry } = require('./service/deleteEntry');
const { searchEntry } = require('./service/searchEntry');


function displayMenu() {
    console.log(
`=========================
  PERSONAL DIARY APP
=========================

1. Create Entry
2. View Entries
3. Read Entry
4. Update Entry
5. Delete Entry
6. Search Entry
7. Exit

Choose option:
`)
}

function main() {
    while (true){
        displayMenu();

        const option = prompt('Enter your choice: ');

        switch (option) {
            case '1':
                createEntry(prompt);
                break;
            case '2':
                viewEntries();
                break;
            case '3':
                readEntry(prompt);
                break;
            case '4':
                updateEntry(prompt);
                break;
            case '5':
                deleteEntry(prompt);
                break;
            case '6':
                searchEntry(prompt);
                break;
            case '7':
                console.log('Exiting...');
                process.exit(0);
            default:
                console.log('Invalid option. Please try again.');
        }
    }
}

main();