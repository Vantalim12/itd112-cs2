import React, { useState, useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  ChoroplethController,
  GeoFeature,
  ColorScale,
  ProjectionScale,
} from "chartjs-chart-geo";
import {
  getRegionalData,
  aggregateByYearRange,
  getTotalsByRegion,
  calculateRegionalStats,
} from "../services/regionalDataService";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ChoroplethController,
  GeoFeature,
  ColorScale,
  ProjectionScale
);

const PhilippinesChoropleth = ({ height = 700 }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [regionalData, setRegionalData] = useState([]);
  const [geoJSON, setGeoJSON] = useState(null);
  const [viewMode, setViewMode] = useState("total"); // 'total' or 'filtered'
  const [yearRange, setYearRange] = useState({ start: "", end: "" });
  const [stats, setStats] = useState(null);

  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  // Load GeoJSON and regional data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log("Loading GeoJSON and regional data...");

        // Load GeoJSON
        const geoResponse = await fetch("/PH_Adm1_Regions.shp.json");
        if (!geoResponse.ok) {
          throw new Error("Failed to load GeoJSON file");
        }
        const geoData = await geoResponse.json();
        console.log("GeoJSON loaded, type:", geoData.type);

        // Handle TopoJSON format
        let features;
        if (geoData.type === "Topology") {
          console.log("Converting TopoJSON to GeoJSON...");
          // Convert TopoJSON to GeoJSON
          const topojson = await import("topojson-client");
          const objectKey = Object.keys(geoData.objects)[0];
          console.log("TopoJSON object key:", objectKey);
          features = topojson.feature(geoData, geoData.objects[objectKey]);
          console.log(
            "Converted features:",
            features.features?.length,
            "regions"
          );
        } else {
          console.log("Using GeoJSON directly");
          features = geoData;
          console.log(
            "GeoJSON features:",
            features.features?.length,
            "regions"
          );
        }

        setGeoJSON(features);

        // Load regional data
        console.log("Loading regional CSV data...");
        const data = await getRegionalData();
        console.log("Regional data loaded:", data.length, "regions");
        setRegionalData(data);

        // Calculate initial stats
        const initialStats = calculateRegionalStats(getTotalsByRegion(data));
        console.log("Stats calculated:", initialStats);
        setStats(initialStats);

        setLoading(false);
        console.log("Data loading complete!");
      } catch (err) {
        console.error("Error loading data:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Create/update chart when data or filters change
  useEffect(() => {
    if (!chartRef.current || !geoJSON || !regionalData.length || loading) {
      console.log("Chart creation skipped:", {
        hasCanvas: !!chartRef.current,
        hasGeoJSON: !!geoJSON,
        hasRegionalData: regionalData.length > 0,
        loading,
      });
      return;
    }

    console.log("Creating/updating chart...");

    // Destroy existing chart
    if (chartInstanceRef.current) {
      console.log("Destroying existing chart");
      chartInstanceRef.current.destroy();
    }

    // Prepare data based on view mode
    let displayData;
    if (viewMode === "filtered" && (yearRange.start || yearRange.end)) {
      const start = parseInt(yearRange.start) || 1988;
      const end = parseInt(yearRange.end) || 2020;
      displayData = aggregateByYearRange(regionalData, start, end);
      const filteredStats = calculateRegionalStats(displayData);
      setStats(filteredStats);
    } else {
      displayData = getTotalsByRegion(regionalData);
    }

    // Create region name mapping for matching
    const regionNameMap = {
      "Ilocos Region": "Region I",
      "Cagayan Valley": "Region II",
      "Central Luzon": "Region III",
      CALABARZON: "Region IV-A",
      MIMAROPA: "Region IV-B",
      "Bicol Region": "Region V",
      "Western Visayas": "Region VI",
      "Central Visayas": "Region VII",
      "Eastern Visayas": "Region VIII",
      "Zamboanga Peninsula": "Region IX",
      "Northern Mindanao": "Region X",
      "Davao Region": "Region XI",
      SOCCSKSARGEN: "Region XII",
      Caraga: "Region XIII",
      "National Capital Region": "NCR",
      "Cordillera Administrative Region": "CAR",
      Bangsamoro: "BARMM",
      "Autonomous Region in Muslim Mindanao": "BARMM",
    };

    // Match GeoJSON features with data
    console.log("Matching GeoJSON features with regional data...");
    console.log(
      "Display data regions:",
      displayData.map((d) => d.region)
    );

    const chartData = geoJSON.features.map((feature) => {
      // GeoJSON uses adm1_en property with format like "Region I (Ilocos Region)"
      const featureName =
        feature.properties.adm1_en ||
        feature.properties.NAME_1 ||
        feature.properties.name ||
        feature.properties.REGION;

      console.log(
        "Processing feature:",
        featureName,
        "| Properties:",
        feature.properties
      );

      // Extract region code from GeoJSON format
      // e.g., "Region I (Ilocos Region)" -> "Region I"
      // e.g., "NCR (National Capital Region)" -> "NCR"
      let regionCode = null;
      if (featureName) {
        // Check if it starts with "Region" or known codes
        if (featureName.startsWith("Region")) {
          // Extract "Region I", "Region IV-A", etc.
          const match = featureName.match(/^(Region [IVX\-A-B]+)/);
          regionCode = match ? match[1] : null;
        } else if (featureName.startsWith("NCR")) {
          regionCode = "NCR";
        } else if (featureName.startsWith("CAR")) {
          regionCode = "CAR";
        } else if (
          featureName.includes("ARMM") ||
          featureName.includes("Bangsamoro") ||
          featureName.includes("BARMM")
        ) {
          regionCode = "BARMM";
        }
      }

      // Try to find matching region
      let matchedRegion = null;
      if (regionCode) {
        matchedRegion = displayData.find((r) => r.region === regionCode);
      }

      // Fallback: try direct name matching
      if (!matchedRegion && featureName) {
        matchedRegion = displayData.find(
          (r) =>
            r.region === featureName ||
            (r.fullName && r.fullName.includes(featureName)) ||
            featureName.includes(r.region) ||
            regionNameMap[featureName] === r.region
        );
      }

      // Additional fallback
      if (!matchedRegion && featureName) {
        for (const [geoName, standardName] of Object.entries(regionNameMap)) {
          if (featureName.includes(geoName)) {
            matchedRegion = displayData.find((r) => r.region === standardName);
            break;
          }
        }
      }

      console.log(
        "Match result:",
        featureName,
        "->",
        regionCode,
        "->",
        matchedRegion
          ? `${matchedRegion.region}: ${matchedRegion.total}`
          : "NO MATCH"
      );

      return {
        feature: feature,
        value: matchedRegion ? matchedRegion.total : 0,
      };
    });

    console.log("Chart data prepared:", chartData.length, "features");
    console.log("Sample chart data:", chartData.slice(0, 3));
    console.log(
      "Chart data with values:",
      chartData.filter((d) => d.value > 0).length,
      "regions with data"
    );

    // Calculate color scale range
    const values = chartData.map((d) => d.value).filter((v) => v > 0);
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    console.log("Value range:", {
      minValue,
      maxValue,
      totalValues: values.length,
    });

    if (values.length === 0) {
      console.error("No valid values found! All regions have 0 emigrants.");
      return;
    }

    // Create chart
    const ctx = chartRef.current.getContext("2d");
    console.log("Creating Chart.js instance with canvas:", chartRef.current);
    console.log(
      "Canvas dimensions:",
      chartRef.current.width,
      "x",
      chartRef.current.height
    );
    console.log(
      "Canvas style dimensions:",
      chartRef.current.style.width,
      "x",
      chartRef.current.style.height
    );

    chartInstanceRef.current = new ChartJS(ctx, {
      type: "choropleth",
      data: {
        labels: chartData.map(
          (d) =>
            d.feature.properties.adm1_en ||
            d.feature.properties.NAME_1 ||
            d.feature.properties.name ||
            "Unknown"
        ),
        datasets: [
          {
            label: "Filipino Emigrants",
            data: chartData.map((d) => ({
              feature: d.feature,
              value: d.value,
            })),
            backgroundColor: (context) => {
              if (!context.dataIndex) return "#e5e7eb";
              const value = context.dataset.data[context.dataIndex]?.value || 0;
              if (value === 0) return "#374151";

              // Purple gradient scale
              const ratio = (value - minValue) / (maxValue - minValue);
              const colors = [
                "#f3e8ff", // lightest
                "#e9d5ff",
                "#d8b4fe",
                "#c084fc",
                "#a855f7",
                "#9333ea",
                "#7e22ce",
                "#6b21a8",
                "#581c87",
                "#4c1d95", // darkest
              ];
              const index = Math.min(
                Math.floor(ratio * colors.length),
                colors.length - 1
              );
              return colors[index];
            },
            borderColor: "#1f2937",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: false,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text:
              viewMode === "filtered" && (yearRange.start || yearRange.end)
                ? `Filipino Emigrants by Region (${yearRange.start || 1988}-${
                    yearRange.end || 2020
                  })`
                : "Filipino Emigrants by Region of Origin (1988-2020)",
            color: "#e5e7eb",
            font: {
              size: 18,
              weight: "bold",
            },
            padding: {
              top: 10,
              bottom: 20,
            },
          },
          legend: {
            display: true,
            position: "bottom",
            labels: {
              color: "#e5e7eb",
              font: {
                size: 12,
              },
              generateLabels: () => {
                const colors = [
                  {
                    color: "#4c1d95",
                    label: `${(maxValue * 0.8).toLocaleString()}+ emigrants`,
                  },
                  {
                    color: "#7e22ce",
                    label: `${(maxValue * 0.6).toLocaleString()} - ${(
                      maxValue * 0.8
                    ).toLocaleString()}`,
                  },
                  {
                    color: "#a855f7",
                    label: `${(maxValue * 0.4).toLocaleString()} - ${(
                      maxValue * 0.6
                    ).toLocaleString()}`,
                  },
                  {
                    color: "#c084fc",
                    label: `${(maxValue * 0.2).toLocaleString()} - ${(
                      maxValue * 0.4
                    ).toLocaleString()}`,
                  },
                  {
                    color: "#e9d5ff",
                    label: `0 - ${(maxValue * 0.2).toLocaleString()}`,
                  },
                  { color: "#374151", label: "No data" },
                ];
                return colors.map((c) => ({
                  text: c.label,
                  fillStyle: c.color,
                  strokeStyle: "#1f2937",
                  lineWidth: 1,
                }));
              },
            },
          },
          tooltip: {
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            titleColor: "#fff",
            bodyColor: "#fff",
            borderColor: "#8b5cf6",
            borderWidth: 2,
            padding: 12,
            displayColors: false,
            callbacks: {
              title: (context) => {
                const feature = context[0].raw.feature;
                return (
                  feature.properties.adm1_en ||
                  feature.properties.NAME_1 ||
                  feature.properties.name ||
                  "Unknown Region"
                );
              },
              label: (context) => {
                const value = context.raw.value || 0;
                const percentage = stats
                  ? ((value / stats.totalEmigrants) * 100).toFixed(2)
                  : 0;
                return [
                  `Emigrants: ${value.toLocaleString()}`,
                  `Percentage: ${percentage}%`,
                  viewMode === "filtered" && (yearRange.start || yearRange.end)
                    ? `Period: ${yearRange.start || 1988}-${
                        yearRange.end || 2020
                      }`
                    : "Period: 1988-2020",
                ];
              },
            },
          },
        },
        scales: {
          projection: {
            axis: "x",
            projection: "mercator",
            projectionScale: 2.5,
            projectionOffset: [0, 0],
          },
          color: {
            axis: "x",
            type: "color",
            quantize: 6,
            legend: {
              position: "bottom-right",
              align: "right",
            },
            interpolate: (v) => {
              const colors = [
                "#f3e8ff",
                "#e9d5ff",
                "#c084fc",
                "#a855f7",
                "#7e22ce",
                "#4c1d95",
              ];
              const index = Math.min(
                Math.floor(v * colors.length),
                colors.length - 1
              );
              return colors[index];
            },
          },
        },
        animation: {
          duration: 1000,
          easing: "easeInOutQuart",
        },
        interaction: {
          mode: "nearest",
          intersect: true,
        },
      },
    });

    console.log("Chart.js instance created successfully!");
    console.log("Chart instance:", chartInstanceRef.current);
    console.log("Chart type:", chartInstanceRef.current?.config?.type);
    console.log(
      "Chart data length:",
      chartInstanceRef.current?.data?.datasets?.[0]?.data?.length || "No data"
    );
    console.log(
      "Canvas dimensions:",
      chartRef.current.width,
      "x",
      chartRef.current.height
    );
    console.log(
      "Canvas visible:",
      chartRef.current.offsetWidth,
      "x",
      chartRef.current.offsetHeight
    );
    console.log(
      "Chart data points:",
      chartInstanceRef.current?.data?.datasets?.[0]?.data?.length || "No data"
    );

    // Cleanup
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [geoJSON, regionalData, viewMode, yearRange, loading]);

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    if (mode === "total") {
      setYearRange({ start: "", end: "" });
      const totalStats = calculateRegionalStats(
        getTotalsByRegion(regionalData)
      );
      setStats(totalStats);
    }
  };

  const handleYearChange = (field, value) => {
    setYearRange((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setYearRange({ start: "", end: "" });
    setViewMode("total");
    const totalStats = calculateRegionalStats(getTotalsByRegion(regionalData));
    setStats(totalStats);
  };

  if (loading) {
    return (
      <div
        style={{
          height: height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-secondary)",
          borderRadius: "12px",
          border: "1px solid var(--border-color)",
          margin: "20px 0",
          gap: "15px",
        }}
      >
        <div className="loader"></div>
        <div style={{ color: "var(--text-primary)", fontSize: "16px" }}>
          Loading Philippine choropleth map...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          height: height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-secondary)",
          borderRadius: "12px",
          border: "1px solid var(--border-color)",
          margin: "20px 0",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <div
          style={{ color: "#ef4444", fontSize: "18px", marginBottom: "10px" }}
        >
          ⚠️ Error Loading Map
        </div>
        <div style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
          {error}
        </div>
        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: "12px",
            marginTop: "10px",
          }}
        >
          Please ensure philippines-regions.geojson is in the public folder
        </div>
      </div>
    );
  }

  return (
    <div
      className="choropleth-container"
      style={{
        background: "var(--bg-secondary)",
        borderRadius: "12px",
        padding: "25px",
        border: "1px solid var(--border-color)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        margin: "20px 0",
      }}
    >
      {/* View Mode Toggle and Filters */}
      <div
        className="choropleth-controls"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginBottom: "25px",
        }}
      >
        {/* View Mode Buttons */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <button
            onClick={() => handleViewModeChange("total")}
            className={`view-mode-btn ${viewMode === "total" ? "active" : ""}`}
            style={{
              background:
                viewMode === "total" ? "#8b5cf6" : "var(--bg-tertiary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-color)",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: viewMode === "total" ? "bold" : "normal",
              transition: "all 0.3s ease",
            }}
          >
            📊 Total (1988-2020)
          </button>
          <button
            onClick={() => handleViewModeChange("filtered")}
            className={`view-mode-btn ${
              viewMode === "filtered" ? "active" : ""
            }`}
            style={{
              background:
                viewMode === "filtered" ? "#8b5cf6" : "var(--bg-tertiary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-color)",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: viewMode === "filtered" ? "bold" : "normal",
              transition: "all 0.3s ease",
            }}
          >
            📅 Year Range Filter
          </button>
        </div>

        {/* Year Range Inputs */}
        {viewMode === "filtered" && (
          <div
            className="year-filter-inputs"
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
              alignItems: "center",
              padding: "15px",
              background: "var(--bg-tertiary)",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "5px" }}
            >
              <label
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                Start Year:
              </label>
              <input
                type="number"
                min="1988"
                max="2020"
                placeholder="1988"
                value={yearRange.start}
                onChange={(e) => handleYearChange("start", e.target.value)}
                style={{
                  background: "var(--bg-primary)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-color)",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  width: "100px",
                }}
              />
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "5px" }}
            >
              <label
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                End Year:
              </label>
              <input
                type="number"
                min="1988"
                max="2020"
                placeholder="2020"
                value={yearRange.end}
                onChange={(e) => handleYearChange("end", e.target.value)}
                style={{
                  background: "var(--bg-primary)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-color)",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  width: "100px",
                }}
              />
            </div>
            <button
              onClick={handleReset}
              style={{
                background: "var(--bg-primary)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-color)",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
                marginTop: "18px",
                transition: "all 0.3s ease",
              }}
            >
              🔄 Reset
            </button>
          </div>
        )}

        {/* Statistics Display */}
        {stats && (
          <div
            className="choropleth-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "10px",
              padding: "15px",
              background: "var(--bg-tertiary)",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--text-secondary)", fontSize: "12px" }}>
                Total Emigrants
              </div>
              <div
                style={{
                  color: "#8b5cf6",
                  fontSize: "18px",
                  fontWeight: "bold",
                }}
              >
                {stats.totalEmigrants.toLocaleString()}
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--text-secondary)", fontSize: "12px" }}>
                Regions
              </div>
              <div
                style={{
                  color: "#8b5cf6",
                  fontSize: "18px",
                  fontWeight: "bold",
                }}
              >
                {stats.totalRegions}
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--text-secondary)", fontSize: "12px" }}>
                Top Region
              </div>
              <div
                style={{
                  color: "#8b5cf6",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                {stats.topRegion?.region || "N/A"}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Canvas */}
      <div
        style={{
          height: "700px",
          width: "100%",
          position: "relative",
          overflow: "visible",
        }}
      >
        <canvas ref={chartRef} width="900" height="600" />
      </div>

      {/* Debug Info */}
      {!loading && (
        <div
          style={{
            marginTop: "10px",
            padding: "10px",
            background: "var(--bg-tertiary)",
            borderRadius: "8px",
            fontSize: "12px",
            color: "var(--text-secondary)",
          }}
        >
          <strong>Debug Info:</strong> GeoJSON Features:{" "}
          {geoJSON?.features?.length || 0} | Regional Data:{" "}
          {regionalData.length} | Canvas: {chartRef.current ? "✓" : "✗"} | Chart
          Instance: {chartInstanceRef.current ? "✓" : "✗"}
        </div>
      )}
    </div>
  );
};

export default PhilippinesChoropleth;
