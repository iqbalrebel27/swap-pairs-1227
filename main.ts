import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const path = "/input/" + readdirSync("/input")[0];
writeFileSync(path.replace(/in/g, "out"), readFileSync(path, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
