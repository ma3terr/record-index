import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export function run(input) {
  const map = new Map();
  for (const record of input.records) {
    const id = record[input.key];
    if (!Object.hasOwn(record, input.key) || typeof id !== "string" || !id) throw new Error("Missing string identifier");
    if (map.has(id)) throw new Error("Duplicate identifier " + id);
    map.set(id, record);
  }
  return Object.fromEntries(map);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node index.mjs INPUT.json");
    const input = JSON.parse(readFileSync(process.argv[2], "utf8"));
    console.log(JSON.stringify(run(input), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
