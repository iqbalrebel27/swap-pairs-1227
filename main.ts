import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputPath = "/input/" + readdirSync("/input")[0];
writeFileSync(inputPath.split("/input/").join("/output/").replace(".in", ".out"), readFileSync(inputPath, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
