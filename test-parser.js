const fs = require("fs");

// Copy the parsing function to test it
function parseCivilStatusData(csvText) {
  const lines = csvText.trim().split("\n");
  const data = [];

  // Start from line 3 (skip headers) and exclude last few lines (totals, source)
  for (let i = 3; i < lines.length - 4; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = line.split(",").map((v) => v.trim().replace(/[" ]/g, ""));

    if (values[0] && !isNaN(parseInt(values[0]))) {
      data.push({
        year: parseInt(values[0]),
        single: parseInt(values[1]) || 0,
        married: parseInt(values[2]) || 0,
        widower: parseInt(values[3]) || 0,
        separated: parseInt(values[4]) || 0,
        divorced: parseInt(values[5]) || 0,
        notReported: parseInt(values[6]) || 0,
      });
    }
  }

  return data;
}

// Test the parser
const csvContent = fs.readFileSync(
  "Emigrant-1988-2020-CivilStatus.csv",
  "utf8"
);
const data = parseCivilStatusData(csvContent);

console.log("Parsed records:", data.length);
console.log("First 5 records:");
console.log(JSON.stringify(data.slice(0, 5), null, 2));
console.log("Last 5 records:");
console.log(JSON.stringify(data.slice(-5), null, 2));

// Check year range
const years = data.map((d) => d.year).sort((a, b) => a - b);
console.log("Year range:", years[0], "to", years[years.length - 1]);
console.log("All years:", years);
