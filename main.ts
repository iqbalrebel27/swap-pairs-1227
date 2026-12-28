import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const output = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + name.replace(".in", ".out"), output);
