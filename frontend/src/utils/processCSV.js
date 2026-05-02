export function processCSV(text) {
  const rows = text.split("\n").slice(1);

  // take first row only (single sample)
  const values = rows[0]
    .split(",")
    .slice(1) // remove label
    .map(Number);

  // normalize for visualization
  const mean = values.reduce((a, b) => a + b, 0) / values.length;

  const normalized = values.map(v => v / mean);

  return normalized.map((v, i) => ({
    x: i,
    y: v,
    transit: v < 0.995   // detect dips
  }));
}