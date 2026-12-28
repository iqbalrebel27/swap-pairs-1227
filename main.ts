import * as fs from "node:fs";

const entryName = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + entryName.replace(".in", ".out"), fs.readFileSync("/input/" + entryName, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
