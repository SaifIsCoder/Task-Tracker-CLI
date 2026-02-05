# Task Tracker CLI

A simple **Node.js command-line task tracker** to manage what you need to do, what you are working on, and what you have completed.
Tasks are stored locally in a JSON file with no external dependencies.

---

## Features

* Add, update, and delete tasks
* Mark tasks as `todo`, `in-progress`, or `done`
* List all tasks
* Filter tasks by status
* Persistent storage using a local JSON file
* No external libraries or frameworks

---

## Requirements

* **Node.js v14+**
* Works on Windows, Linux, and macOS

Check Node installation:

```bash
node -v
```

---

## Installation

1. Create a project folder:

```bash
mkdir task-tracker
cd task-tracker
```

2. Add the CLI file:

```text
task.js
```

3. (Optional) Create an empty JSON file:

```json
[]
```

> If `tasks.json` does not exist, the program will create it automatically.

---

## Usage

Run all commands from the project directory:

```bash
node task.js <command> [arguments]
```

---

## Commands

### Add a task

```bash
node task.js add "Build CLI task tracker"
```

---

### Update a task title

```bash
node task.js update 1 "Build CLI task tracker with Node.js"
```

---

### Delete a task

```bash
node task.js delete 1
```

---

### Mark task status

```bash
node task.js mark 1 todo
node task.js mark 2 in-progress
node task.js mark 1 done
```

---

### List tasks

List all tasks:

```bash
node task.js list
```

List tasks by status:

```bash
node task.js list todo
node task.js list in-progress
node task.js list done
```

---

## Task Data Format

Tasks are stored in `tasks.json` as an array:

```json
[
  {
    "id": 1,
    "title": "Build CLI task tracker",
    "status": "todo",
    "createdAt": "2026-02-05T10:00:00.000Z",
    "updatedAt": "2026-02-05T10:00:00.000Z"
  }
]
```

### Status values

* `todo`
* `in-progress`
* `done`

---

## Error Handling

The application will fail fast and show clear errors when:

* A task ID does not exist
* An invalid status is provided
* Required arguments are missing
* `tasks.json` contains invalid JSON

If `tasks.json` is corrupted, fix it manually or delete it and rerun the command.

---

## Design Notes

* Uses only Node.js core modules (`fs`, `path`)
* Uses positional arguments only
* Synchronous file operations (appropriate for CLI tools)
* Designed for clarity, safety, and extensibility

---

## License

MIT — free to use, modify, and distribute.
