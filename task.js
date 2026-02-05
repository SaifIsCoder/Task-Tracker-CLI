#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(process.cwd(), "tasks.json");

/* ---------- Utilities ---------- */

function loadTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }

  try {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    console.error("Failed to read tasks.json (invalid JSON)");
    process.exit(1);
  }
}

function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

function getNextId(tasks) {
  return tasks.length === 0 ? 1 : Math.max(...tasks.map(t => t.id)) + 1;
}

function requireTask(tasks, id) {
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.error(`Task with id ${id} not found`);
    process.exit(1);
  }
  return task;
}

/* ---------- Commands ---------- */

function addTask(title) {
  if (!title) {
    console.error("Task title is required");
    process.exit(1);
  }

  const tasks = loadTasks();
  const now = new Date().toISOString();

  tasks.push({
    id: getNextId(tasks),
    title,
    status: "todo",
    createdAt: now,
    updatedAt: now
  });

  saveTasks(tasks);
  console.log("Task added");
}

function updateTask(id, title) {
  if (!title) {
    console.error("New title is required");
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = requireTask(tasks, id);

  task.title = title;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log("Task updated");
}

function deleteTask(id) {
  const tasks = loadTasks();
  const filtered = tasks.filter(t => t.id !== id);

  if (filtered.length === tasks.length) {
    console.error(`Task with id ${id} not found`);
    process.exit(1);
  }

  saveTasks(filtered);
  console.log("Task deleted");
}

function markTask(id, status) {
  const allowed = ["todo", "in-progress", "done"];
  if (!allowed.includes(status)) {
    console.error(`Status must be one of: ${allowed.join(", ")}`);
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = requireTask(tasks, id);

  task.status = status;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log(`Task marked as ${status}`);
}

function listTasks(filter) {
  const tasks = loadTasks();
  const filtered = filter ? tasks.filter(t => t.status === filter) : tasks;

  if (filtered.length === 0) {
    console.log("📭 No tasks found");
    return;
  }

  filtered.forEach(t => {
    console.log(
      `[${t.id}] ${t.title} | ${t.status}`
    );
  });
}

/* ---------- CLI Parsing ---------- */

const [, , command, ...args] = process.argv;

switch (command) {
  case "add":
    addTask(args.join(" "));
    break;

  case "update":
    updateTask(Number(args[0]), args.slice(1).join(" "));
    break;

  case "delete":
    deleteTask(Number(args[0]));
    break;

  case "mark":
    markTask(Number(args[0]), args[1]);
    break;

  case "list":
    listTasks(args[0]);
    break;

  default:
    console.log(`
Usage:
  node task.js add "Task title"
  node task.js update <id> "New title"
  node task.js delete <id>
  node task.js mark <id> todo|in-progress|done
  node task.js list
  node task.js list todo|in-progress|done
`);
}
