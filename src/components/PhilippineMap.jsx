import React from "react";

const PhilippineMap = ({ data, height = 500 }) => {
  // Sample data mapping for Philippine regions
  const regionData = {
    NCR: { emigrants: 45000, color: "#8b5cf6" },
    CAR: { emigrants: 8000, color: "#ddd6fe" },
    "Region I": { emigrants: 15000, color: "#c4b5fd" },
    "Region II": { emigrants: 12000, color: "#c4b5fd" },
    "Region III": { emigrants: 25000, color: "#a78bfa" },
    "Region IV-A": { emigrants: 35000, color: "#8b5cf6" },
    "Region IV-B": { emigrants: 10000, color: "#ddd6fe" },
    "Region V": { emigrants: 18000, color: "#c4b5fd" },
    "Region VI": { emigrants: 22000, color: "#a78bfa" },
    "Region VII": { emigrants: 28000, color: "#a78bfa" },
    "Region VIII": { emigrants: 14000, color: "#c4b5fd" },
    "Region IX": { emigrants: 9000, color: "#ddd6fe" },
    "Region X": { emigrants: 16000, color: "#c4b5fd" },
    "Region XI": { emigrants: 20000, color: "#a78bfa" },
    "Region XII": { emigrants: 11000, color: "#ddd6fe" },
    "Region XIII": { emigrants: 7000, color: "#ede9fe" },
    ARMM: { emigrants: 5000, color: "#ede9fe" },
  };

  const getColor = (emigrants) => {
    if (emigrants > 40000) return "#6d28d9"; // Darkest purple
    if (emigrants > 30000) return "#8b5cf6"; // Dark purple
    if (emigrants > 20000) return "#a78bfa"; // Medium purple
    if (emigrants > 15000) return "#c4b5fd"; // Light purple
    if (emigrants > 10000) return "#ddd6fe"; // Lighter purple
    return "#ede9fe"; // Lightest purple
  };

  const [hoveredRegion, setHoveredRegion] = React.useState(null);

  return (
    <div className="philippine-map-container">
      <div
        className="map-wrapper"
        style={{ position: "relative", width: "100%", height: height }}
      >
        <svg
          viewBox="0 0 800 600"
          style={{ width: "100%", height: "100%", background: "#1a1a2e" }}
        >
          {/* Luzon */}
          <g id="luzon">
            {/* NCR (Metro Manila) */}
            <circle
              cx="400"
              cy="280"
              r="15"
              fill={getColor(regionData["NCR"].emigrants)}
              stroke="#ffffff"
              strokeWidth="2"
              onMouseEnter={() => setHoveredRegion("NCR")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region III (Central Luzon) */}
            <polygon
              points="350,250 450,250 460,290 340,290"
              fill={getColor(regionData["Region III"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region III")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region IV-A (CALABARZON) */}
            <polygon
              points="360,290 440,290 450,340 350,340"
              fill={getColor(regionData["Region IV-A"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region IV-A")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region I (Ilocos) */}
            <polygon
              points="320,180 380,180 390,250 310,250"
              fill={getColor(regionData["Region I"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region I")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* CAR (Cordillera) */}
            <polygon
              points="350,180 400,180 410,220 340,220"
              fill={getColor(regionData["CAR"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("CAR")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region II (Cagayan Valley) */}
            <polygon
              points="400,150 460,150 470,200 390,200"
              fill={getColor(regionData["Region II"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region II")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region V (Bicol) */}
            <polygon
              points="420,340 480,340 490,380 410,380"
              fill={getColor(regionData["Region V"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region V")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />
          </g>

          {/* Visayas */}
          <g id="visayas">
            {/* Region VI (Western Visayas) */}
            <polygon
              points="300,380 360,380 370,420 290,420"
              fill={getColor(regionData["Region VI"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region VI")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region VII (Central Visayas) */}
            <polygon
              points="370,380 430,380 440,420 360,420"
              fill={getColor(regionData["Region VII"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region VII")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region VIII (Eastern Visayas) */}
            <polygon
              points="440,380 500,380 510,420 430,420"
              fill={getColor(regionData["Region VIII"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region VIII")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />
          </g>

          {/* Mindanao */}
          <g id="mindanao">
            {/* Region IX (Zamboanga Peninsula) */}
            <polygon
              points="280,450 340,450 350,490 270,490"
              fill={getColor(regionData["Region IX"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region IX")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region X (Northern Mindanao) */}
            <polygon
              points="350,450 410,450 420,490 340,490"
              fill={getColor(regionData["Region X"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region X")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region XI (Davao) */}
            <polygon
              points="420,450 480,450 490,490 410,490"
              fill={getColor(regionData["Region XI"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region XI")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region XII (SOCCSKSARGEN) */}
            <polygon
              points="350,490 410,490 420,530 340,530"
              fill={getColor(regionData["Region XII"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region XII")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* Region XIII (Caraga) */}
            <polygon
              points="480,450 540,450 550,490 470,490"
              fill={getColor(regionData["Region XIII"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("Region XIII")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />

            {/* ARMM */}
            <polygon
              points="280,490 340,490 350,530 270,530"
              fill={getColor(regionData["ARMM"].emigrants)}
              stroke="#ffffff"
              strokeWidth="1"
              onMouseEnter={() => setHoveredRegion("ARMM")}
              onMouseLeave={() => setHoveredRegion(null)}
              style={{ cursor: "pointer" }}
            />
          </g>

          {/* Region Labels */}
          <text
            x="400"
            y="285"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="10"
            fontWeight="bold"
          >
            NCR
          </text>
          <text x="400" y="270" textAnchor="middle" fill="#ffffff" fontSize="8">
            III
          </text>
          <text x="400" y="315" textAnchor="middle" fill="#ffffff" fontSize="8">
            IV-A
          </text>
          <text x="350" y="215" textAnchor="middle" fill="#ffffff" fontSize="8">
            I
          </text>
          <text x="375" y="200" textAnchor="middle" fill="#ffffff" fontSize="8">
            CAR
          </text>
          <text x="425" y="175" textAnchor="middle" fill="#ffffff" fontSize="8">
            II
          </text>
          <text x="450" y="360" textAnchor="middle" fill="#ffffff" fontSize="8">
            V
          </text>
          <text x="325" y="400" textAnchor="middle" fill="#ffffff" fontSize="8">
            VI
          </text>
          <text x="400" y="400" textAnchor="middle" fill="#ffffff" fontSize="8">
            VII
          </text>
          <text x="470" y="400" textAnchor="middle" fill="#ffffff" fontSize="8">
            VIII
          </text>
          <text x="315" y="470" textAnchor="middle" fill="#ffffff" fontSize="8">
            IX
          </text>
          <text x="380" y="470" textAnchor="middle" fill="#ffffff" fontSize="8">
            X
          </text>
          <text x="450" y="470" textAnchor="middle" fill="#ffffff" fontSize="8">
            XI
          </text>
          <text x="380" y="510" textAnchor="middle" fill="#ffffff" fontSize="8">
            XII
          </text>
          <text x="515" y="470" textAnchor="middle" fill="#ffffff" fontSize="8">
            XIII
          </text>
          <text x="315" y="510" textAnchor="middle" fill="#ffffff" fontSize="8">
            ARMM
          </text>
        </svg>

        {/* Tooltip */}
        {hoveredRegion && (
          <div
            className="map-tooltip"
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "rgba(0, 0, 0, 0.8)",
              color: "white",
              padding: "10px",
              borderRadius: "5px",
              fontSize: "12px",
              zIndex: 1000,
            }}
          >
            <div>
              <strong>{hoveredRegion}</strong>
            </div>
            <div>
              Emigrants: {regionData[hoveredRegion].emigrants.toLocaleString()}
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="choropleth-legend" style={{ marginTop: "20px" }}>
        <h4 style={{ color: "#ffffff", marginBottom: "10px" }}>
          Emigrant Intensity by Region
        </h4>
        <div
          className="legend-scale"
          style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}
        >
          <div
            className="legend-item"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "20px",
                height: "15px",
                backgroundColor: "#6d28d9",
              }}
            ></div>
            <span style={{ color: "#ffffff", fontSize: "12px" }}>
              &gt; 40,000
            </span>
          </div>
          <div
            className="legend-item"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "20px",
                height: "15px",
                backgroundColor: "#8b5cf6",
              }}
            ></div>
            <span style={{ color: "#ffffff", fontSize: "12px" }}>
              30,000 - 40,000
            </span>
          </div>
          <div
            className="legend-item"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "20px",
                height: "15px",
                backgroundColor: "#a78bfa",
              }}
            ></div>
            <span style={{ color: "#ffffff", fontSize: "12px" }}>
              20,000 - 30,000
            </span>
          </div>
          <div
            className="legend-item"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "20px",
                height: "15px",
                backgroundColor: "#c4b5fd",
              }}
            ></div>
            <span style={{ color: "#ffffff", fontSize: "12px" }}>
              15,000 - 20,000
            </span>
          </div>
          <div
            className="legend-item"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "20px",
                height: "15px",
                backgroundColor: "#ddd6fe",
              }}
            ></div>
            <span style={{ color: "#ffffff", fontSize: "12px" }}>
              10,000 - 15,000
            </span>
          </div>
          <div
            className="legend-item"
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "20px",
                height: "15px",
                backgroundColor: "#ede9fe",
              }}
            ></div>
            <span style={{ color: "#ffffff", fontSize: "12px" }}>
              &lt; 10,000
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhilippineMap;

