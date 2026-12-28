import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const content = readFileSync("/input/" + fileName, "utf8");
const swapped = content.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + fileName.replace(".in", ".out"), swapped);
