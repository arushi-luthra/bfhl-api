function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

export function gcdArray(arr) {
  return arr.reduce(gcd);
}
