const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../../data");

function readData(filename) {
  const filePath = path.join(dataDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw || "[]");
}

function writeData(filename, data) {
  const filePath = path.join(dataDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// Simple unique id generator (timestamp + random) - good enough for a JSON-file backed store
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// Sequential numeric id generator - used for the media library (1, 2, 3...)
function generateNumericId(items) {
  if (!items || items.length === 0) return 1;
  const maxId = Math.max(...items.map((i) => i.id));
  return maxId + 1;
}

module.exports = { readData, writeData, generateId, generateNumericId };
