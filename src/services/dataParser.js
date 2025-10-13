// Service to parse and clean the real Filipino emigrants CSV data

/**
 * Parse Civil Status CSV data
 * Format: YEAR,Single,Married,Widower,Separated,Divorced,Not Reported,TOTAL
 */
export const parseCivilStatusData = (csvText) => {
  const lines = csvText.trim().split("\n");
  const data = [];

  // Start from line 3 (skip headers) and exclude last few lines (totals, source)
  for (let i = 3; i < lines.length - 4; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Better CSV parsing that handles quoted fields with commas
    const values = [];
    let current = "";
    let inQuotes = false;

    for (let j = 0; j < line.length; j++) {
      const char = line[j];

      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(current.trim().replace(/[" ]/g, ""));
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim().replace(/[" ]/g, ""));

    if (values[0] && !isNaN(parseInt(values[0]))) {
      data.push({
        year: parseInt(values[0]),
        single: parseInt(values[1].replace(/,/g, "")) || 0,
        married: parseInt(values[2].replace(/,/g, "")) || 0,
        widower: parseInt(values[3].replace(/,/g, "")) || 0,
        separated: parseInt(values[4].replace(/,/g, "")) || 0,
        divorced: parseInt(values[5].replace(/,/g, "")) || 0,
        notReported: parseInt(values[6].replace(/,/g, "")) || 0,
      });
    }
  }

  return data;
};

/**
 * Parse Sex CSV data
 * Format: YEAR, MALE, FEMALE, TOTAL, SEX RATIO
 */
export const parseSexData = (csvText) => {
  const lines = csvText.trim().split("\n");
  const data = [];

  // Data starts from line 6, every 2 lines
  for (let i = 6; i < lines.length - 10; i += 2) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = line.split(",").map((v) => v.trim().replace(/[" ]/g, ""));

    if (values[2] && !isNaN(parseInt(values[2]))) {
      data.push({
        year: parseInt(values[2]),
        male: parseInt(values[3]) || 0,
        female: parseInt(values[4]) || 0,
        total: parseInt(values[5]) || 0,
        sexRatio: values[6] || "",
      });
    }
  }

  return data;
};

/**
 * Parse Major Country CSV data
 * Format: YEAR,USA,CANADA,JAPAN,AUSTRALIA,ITALY,NEW ZEALAND,UNITED KINGDOM,GERMANY,SOUTH KOREA,SPAIN,OTHERS,TOTAL
 */
export const parseCountryData = (csvText) => {
  const lines = csvText.trim().split("\n");
  const data = [];

  // Data starts from line 4
  for (let i = 4; i < lines.length - 9; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = line.split(",").map((v) => v.trim().replace(/[" ]/g, ""));

    if (values[0] && !isNaN(parseInt(values[0]))) {
      data.push({
        year: parseInt(values[0]),
        usa: parseInt(values[1]) || 0,
        canada: parseInt(values[2]) || 0,
        japan: parseInt(values[3]) || 0,
        australia: parseInt(values[4]) || 0,
        italy: parseInt(values[5]) || 0,
        newZealand: parseInt(values[6]) || 0,
        unitedKingdom: parseInt(values[7]) || 0,
        germany: parseInt(values[8]) || 0,
        southKorea: parseInt(values[9]) || 0,
        spain: parseInt(values[10]) || 0,
        others: parseInt(values[11]) || 0,
        total: parseInt(values[12]) || 0,
      });
    }
  }

  return data;
};

/**
 * Parse Age Group CSV data
 * Format: AGE GROUP, years 1981-2020, TOTAL, %
 */
export const parseAgeData = (csvText) => {
  const lines = csvText.trim().split("\n");
  const yearlyData = [];
  const ageGroups = [
    "14-Below",
    "15-19",
    "20-24",
    "25-29",
    "30-34",
    "35-39",
    "40-44",
    "45-49",
    "50-54",
    "55-59",
    "60-64",
    "65-69",
    "70-Above",
  ];

  // Get years from header (line 3)
  const headerLine = lines[2].split(",");
  const years = [];
  for (let i = 1; i <= 40; i++) {
    years.push(1980 + i);
  }

  // Parse each age group row (lines 3-15)
  for (let yearIdx = 0; yearIdx < 40; yearIdx++) {
    const yearData = {
      year: years[yearIdx],
      ageGroups: {},
    };

    for (let ageIdx = 0; ageIdx < ageGroups.length; ageIdx++) {
      const line = lines[3 + ageIdx];
      const values = line.split(",").map((v) => v.trim().replace(/[" ]/g, ""));
      yearData.ageGroups[ageGroups[ageIdx]] =
        parseInt(values[yearIdx + 1]) || 0;
    }

    yearlyData.push(yearData);
  }

  return yearlyData;
};

/**
 * Aggregate country data for choropleth map
 */
export const getCountryTotals = (countryData) => {
  const totals = {
    USA: 0,
    Canada: 0,
    Japan: 0,
    Australia: 0,
    Italy: 0,
    "New Zealand": 0,
    "United Kingdom": 0,
    Germany: 0,
    "South Korea": 0,
    Spain: 0,
    Others: 0,
  };

  countryData.forEach((yearData) => {
    totals.USA += yearData.usa;
    totals.Canada += yearData.canada;
    totals.Japan += yearData.japan;
    totals.Australia += yearData.australia;
    totals.Italy += yearData.italy;
    totals["New Zealand"] += yearData.newZealand;
    totals["United Kingdom"] += yearData.unitedKingdom;
    totals.Germany += yearData.germany;
    totals["South Korea"] += yearData.southKorea;
    totals.Spain += yearData.spain;
    totals.Others += yearData.others;
  });

  return Object.entries(totals).map(([country, total]) => ({
    country,
    total,
    code: getCountryCode(country),
  }));
};

/**
 * Get ISO country codes for choropleth
 */
const getCountryCode = (country) => {
  const codes = {
    USA: "US",
    Canada: "CA",
    Japan: "JP",
    Australia: "AU",
    Italy: "IT",
    "New Zealand": "NZ",
    "United Kingdom": "GB",
    Germany: "DE",
    "South Korea": "KR",
    Spain: "ES",
    Others: "OT",
  };
  return codes[country] || country;
};
