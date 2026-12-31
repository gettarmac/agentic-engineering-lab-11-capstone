/**
 * The database: one JSON file per table, read and written whole, because the app has to run
 * with nothing installed. The folder comes from FERNROW_DATA when it is set (the tests point it
 * at a scratch copy), and is read on every call. A table whose file does not exist is empty.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_FOLDER = fileURLToPath(new URL("../data/", import.meta.url));

export const dataFile = (name) => join(process.env.FERNROW_DATA ?? DEFAULT_FOLDER, name);

export function readTable(name, empty = []) {
  const file = dataFile(name);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : empty;
}

export function writeTable(name, rows) {
  writeFileSync(dataFile(name), `${JSON.stringify(rows, null, 2)}\n`);
}

export const listSocieties = () => readTable("societies.json");
export const findSociety = (id) => listSocieties().find((society) => society.id === id) ?? null;
export const findSocietyBySlug = (slug) => listSocieties().find((society) => society.slug === slug) ?? null;

export const listMembers = () => readTable("members.json");
export const findMember = (id) => listMembers().find((member) => member.id === id) ?? null;

export const listPlots = () => readTable("plots.json");
export const findPlot = (id) => listPlots().find((plot) => plot.id === id) ?? null;

export const listWaiting = () => readTable("waiting.json");
