const fs = require('fs');
const path = "data/entries.json";

function LoadEntries() {
  if (!fs.existsSync(path)) {
    return [];
  }

  const data = fs.readFileSync(path, "utf8").trim();
  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data);
  } catch (err) {
    console.error(`Failed to parse ${path}:`, err.message);
    return [];
  }
}

function saveEntries(entries) {
    fs.writeFileSync(path,JSON.stringify(entries, null, 2));
}

module.exports = {
    LoadEntries,
    saveEntries
}