import Papa from "papaparse";

/**
 * Regional Data Service
 * Handles parsing and processing of Philippine regional emigrant data
 */

// Region name mapping from CSV to standardized names
const REGION_NAME_MAP = {
  "Region I - Ilocos Region": "Region I",
  "Region II - Cagayan Valley": "Region II",
  "Region III - Central Luzon": "Region III",
  "Region IV A - CALABARZON": "Region IV-A",
  "Region IV B - MIMAROPA": "Region IV-B",
  "Region V - Bicol Region": "Region V",
  "Region VI - Western Visayas": "Region VI",
  "Region VII - Central Visayas": "Region VII",
  "Region VIII - Eastern Visayas": "Region VIII",
  "Region IX - Zamboanga Peninsula": "Region IX",
  "Region X - Northern Mindanao": "Region X",
  "Region XI - Davao Region": "Region XI",
  "Region XII - SOCCSKSARGEN": "Region XII",
  "Region XIII - Caraga": "Region XIII",
  "Autonomous Region in Muslim Mindanao (ARMM)": "BARMM",
  "Cordillera Administrative Region (CAR)": "CAR",
  "National Capital Region (NCR)": "NCR",
  "Not Reported / No Response": "Not Reported",
};

/**
 * Parse CSV data and extract regional information
 * @param {string} csvText - Raw CSV text content
 * @returns {Array} Array of regional data objects
 */
export const parseRegionalCSV = (csvText) => {
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: false, // Don't use header mode due to complex CSV structure
      skipEmptyLines: true,
      complete: (results) => {
        try {
          console.log("CSV parsed, total rows:", results.data.length);

          // Find the header row (should be row with "REGION" as first column)
          let headerRowIndex = -1;
          for (let i = 0; i < results.data.length; i++) {
            if (results.data[i][0] === "REGION") {
              headerRowIndex = i;
              break;
            }
          }

          if (headerRowIndex === -1) {
            throw new Error("Could not find header row in CSV");
          }

          console.log("Header row found at index:", headerRowIndex);
          const headers = results.data[headerRowIndex];
          console.log("Headers:", headers.slice(0, 5), "...");

          // Process data rows (skip header and empty rows)
          const regionalData = [];
          for (let i = headerRowIndex + 1; i < results.data.length; i++) {
            const row = results.data[i];
            const regionName = row[0];

            // Skip if no region name or if it's the TOTAL row
            if (
              !regionName ||
              regionName.trim() === "" ||
              regionName.includes("TOTAL")
            ) {
              continue;
            }

            const region = regionName.trim();
            const standardName = REGION_NAME_MAP[region] || region;

            // Extract yearly data (columns 1-33 are years 1988-2020)
            const yearlyData = {};
            for (let yearIndex = 0; yearIndex < 33; yearIndex++) {
              const year = 1988 + yearIndex;
              const value = row[yearIndex + 1]; // +1 because first column is region name

              // Clean the value (remove commas, spaces, and parse)
              let cleanValue = 0;
              if (value !== undefined && value !== null && value !== "") {
                const stringValue = String(value).replace(/[,\s]/g, "");
                cleanValue = parseInt(stringValue) || 0;
              }
              yearlyData[year] = cleanValue;
            }

            // Get total from column 34 (index 34)
            const totalValue = row[34];
            let total = 0;
            if (totalValue) {
              const stringValue = String(totalValue).replace(/[,\s]/g, "");
              total = parseInt(stringValue) || 0;
            }

            // If no total, calculate from yearly data
            if (total === 0) {
              total = Object.values(yearlyData).reduce(
                (sum, val) => sum + val,
                0
              );
            }

            // Get percentage from column 35 (index 35)
            const percentValue = row[35];
            let percentage = 0;
            if (percentValue) {
              const stringValue = String(percentValue).replace(/[%\s]/g, "");
              percentage = parseFloat(stringValue) || 0;
            }

            regionalData.push({
              region: standardName,
              fullName: region,
              yearlyData,
              total,
              percentage,
            });
          }

          console.log("Parsed regional data:", regionalData.length, "regions");
          console.log("Sample region:", regionalData[0]);
          resolve(regionalData);
        } catch (error) {
          console.error("Error parsing CSV:", error);
          reject(error);
        }
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

/**
 * Fetch and parse the regional CSV file
 * @returns {Promise<Array>} Regional data array
 */
export const getRegionalData = async () => {
  try {
    const response = await fetch("/Emigrant-1988-2020-PlaceOfOrigin.csv");
    if (!response.ok) {
      throw new Error("Failed to fetch regional data CSV");
    }
    const csvText = await response.text();
    const data = await parseRegionalCSV(csvText);
    return data;
  } catch (error) {
    console.error("Error loading regional data:", error);
    // Return fallback data based on the CSV structure
    return getFallbackRegionalData();
  }
};

/**
 * Aggregate regional data for a specific year range
 * @param {Array} regionalData - Full regional data array
 * @param {number} startYear - Start year (inclusive)
 * @param {number} endYear - End year (inclusive)
 * @returns {Array} Aggregated regional data
 */
export const aggregateByYearRange = (regionalData, startYear, endYear) => {
  if (!regionalData || regionalData.length === 0) {
    return [];
  }

  const start = startYear || 1988;
  const end = endYear || 2020;

  return regionalData.map((region) => {
    let total = 0;
    for (let year = start; year <= end; year++) {
      total += region.yearlyData[year] || 0;
    }

    return {
      region: region.region,
      fullName: region.fullName,
      total,
      yearRange: `${start}-${end}`,
    };
  });
};

/**
 * Get total emigrants for all years (1988-2020)
 * @param {Array} regionalData - Full regional data array
 * @returns {Array} Regional totals
 */
export const getTotalsByRegion = (regionalData) => {
  if (!regionalData || regionalData.length === 0) {
    return [];
  }

  return regionalData.map((region) => ({
    region: region.region,
    fullName: region.fullName,
    total: region.total,
    percentage: region.percentage,
  }));
};

/**
 * Format data for Chart.js Geo compatibility
 * @param {Array} regionalData - Regional data array
 * @param {Object} geoJSON - GeoJSON feature collection
 * @returns {Array} Formatted data for choropleth
 */
export const formatForChoropleth = (regionalData, geoJSON) => {
  if (!regionalData || !geoJSON || !geoJSON.features) {
    return [];
  }

  const dataMap = {};
  regionalData.forEach((region) => {
    dataMap[region.region] = region.total;
  });

  return geoJSON.features.map((feature) => {
    const regionName =
      feature.properties.NAME_1 ||
      feature.properties.name ||
      feature.properties.REGION;
    const matchedData = regionalData.find(
      (r) =>
        r.region === regionName ||
        r.fullName === regionName ||
        regionName.includes(r.region)
    );

    return {
      feature,
      value: matchedData ? matchedData.total : 0,
    };
  });
};

/**
 * Fallback regional data based on actual CSV values
 * @returns {Array} Fallback regional data
 */
const getFallbackRegionalData = () => {
  return [
    {
      region: "NCR",
      fullName: "National Capital Region (NCR)",
      total: 687256,
      percentage: 31.56,
    },
    {
      region: "Region III",
      fullName: "Region III - Central Luzon",
      total: 356862,
      percentage: 16.39,
    },
    {
      region: "Region IV-A",
      fullName: "Region IV A - CALABARZON",
      total: 349471,
      percentage: 16.05,
    },
    {
      region: "Region I",
      fullName: "Region I - Ilocos Region",
      total: 242222,
      percentage: 11.12,
    },
    {
      region: "Region VII",
      fullName: "Region VII - Central Visayas",
      total: 132522,
      percentage: 6.08,
    },
    {
      region: "Region VI",
      fullName: "Region VI - Western Visayas",
      total: 76464,
      percentage: 3.51,
    },
    {
      region: "Region XI",
      fullName: "Region XI - Davao Region",
      total: 59183,
      percentage: 2.72,
    },
    {
      region: "CAR",
      fullName: "Cordillera Administrative Region (CAR)",
      total: 47871,
      percentage: 2.2,
    },
    {
      region: "Region II",
      fullName: "Region II - Cagayan Valley",
      total: 47935,
      percentage: 2.2,
    },
    {
      region: "Region X",
      fullName: "Region X - Northern Mindanao",
      total: 42489,
      percentage: 1.95,
    },
    {
      region: "Region V",
      fullName: "Region V - Bicol Region",
      total: 35939,
      percentage: 1.65,
    },
    {
      region: "Region VIII",
      fullName: "Region VIII - Eastern Visayas",
      total: 32004,
      percentage: 1.47,
    },
    {
      region: "Region XII",
      fullName: "Region XII - SOCCSKSARGEN",
      total: 19382,
      percentage: 0.89,
    },
    {
      region: "Region IX",
      fullName: "Region IX - Zamboanga Peninsula",
      total: 18763,
      percentage: 0.86,
    },
    {
      region: "Region XIII",
      fullName: "Region XIII - Caraga",
      total: 15388,
      percentage: 0.71,
    },
    {
      region: "Region IV-B",
      fullName: "Region IV B - MIMAROPA",
      total: 13281,
      percentage: 0.61,
    },
    {
      region: "BARMM",
      fullName: "Autonomous Region in Muslim Mindanao (ARMM)",
      total: 626,
      percentage: 0.03,
    },
  ].map((region) => ({
    ...region,
    yearlyData: {}, // Empty yearly data for fallback
  }));
};

/**
 * Calculate statistics for regional data
 * @param {Array} regionalData - Regional data array
 * @returns {Object} Statistics object
 */
export const calculateRegionalStats = (regionalData) => {
  if (!regionalData || regionalData.length === 0) {
    return {
      totalEmigrants: 0,
      totalRegions: 0,
      averagePerRegion: 0,
      topRegion: null,
      lowestRegion: null,
    };
  }

  const totals = regionalData.map((r) => r.total);
  const totalEmigrants = totals.reduce((sum, val) => sum + val, 0);

  const sorted = [...regionalData].sort((a, b) => b.total - a.total);

  return {
    totalEmigrants,
    totalRegions: regionalData.length,
    averagePerRegion: Math.round(totalEmigrants / regionalData.length),
    topRegion: sorted[0],
    lowestRegion: sorted[sorted.length - 1],
  };
};
