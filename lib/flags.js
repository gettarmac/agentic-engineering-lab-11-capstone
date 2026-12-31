/**
 * Feature flags live in the data folder (`flags.json`), so the committee's admin can turn a
 * feature on or off without a deploy. A flag that is missing is off.
 */
import { readTable } from "./db.js";

export function isOn(name) {
  return readTable("flags.json", {})[name] === true;
}
