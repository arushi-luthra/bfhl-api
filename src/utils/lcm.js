import { gcdArray } from "./gcd.js";

export function lcmArray(arr) {
  return arr.reduce((a, b) => (a * b) / gcdArray([a, b]));
}
