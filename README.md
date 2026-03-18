# Personal Diary (CLI)

A simple **command-line diary backend** that stores entries in JSON and exposes CRUD-style operations. It’s built with Node.js and designed to be used from a terminal/CLI.

## ✅ What it does

- Create, read, update, delete, and search diary entries
- Stores all entries in a single JSON file (`data/entries.json`)
- Organized as a small service layer (`service/*.js`) with helper utilities

## 🚀 Getting started

1. Install dependencies:

```bash
npm install
```

2. Run the CLI-style app (example):

```bash
node index.js
```

## 🗂️ Project structure

- `index.js` — entry point (CLI/command-based behavior)
- `service/` — core diary operations (create, read, update, delete, search, view)
- `data/entries.json` — stored diary entries
- `utils/helper.js` — shared utilities

## 🎯 Notes

This is meant to be a simple CLI-based diary backend; the UI/CLI wrapper is in `index.js` and the core logic lives in `service/`.
