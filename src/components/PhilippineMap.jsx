import React from "react";

const PhilippineMap = ({ data, height = 600 }) => {
  // Enhanced regional data with more realistic population density mapping
  const regionData = {
    NCR: { emigrants: 89000, population: 13484462 },
    "Region I": { emigrants: 45000, population: 5301139 },
    "Region II": { emigrants: 28000, population: 3685744 },
    "Region III": { emigrants: 67000, population: 12422172 },
    "Region IV-A": { emigrants: 78000, population: 16195042 },
    "Region IV-B": { emigrants: 32000, population: 3228558 },
    "Region V": { emigrants: 41000, population: 6057727 },
    "Region VI": { emigrants: 52000, population: 7954723 },
    "Region VII": { emigrants: 58000, population: 8081988 },
    "Region VIII": { emigrants: 35000, population: 4547150 },
    "Region IX": { emigrants: 29000, population: 3875576 },
    "Region X": { emigrants: 38000, population: 5022768 },
    "Region XI": { emigrants: 44000, population: 5243536 },
    "Region XII": { emigrants: 31000, population: 4545276 },
    "Region XIII": { emigrants: 22000, population: 2804788 },
    CAR: { emigrants: 18000, population: 1797660 },
    BARMM: { emigrants: 15000, population: 4404288 },
  };

  // Calculate density (emigrants per 100k population) for more accurate coloring
  const getEmigrantDensity = (regionKey) => {
    const region = regionData[regionKey];
    return (region.emigrants / region.population) * 100000;
  };

  const getColor = (regionKey) => {
    const density = getEmigrantDensity(regionKey);
    if (density > 2500) return "#8B0000"; // Dark red - highest density
    if (density > 2000) return "#B22222"; // Fire brick
    if (density > 1500) return "#DC143C"; // Crimson
    if (density > 1000) return "#FF4500"; // Orange red
    if (density > 700) return "#FF6347"; // Tomato
    if (density > 500) return "#FF7F50"; // Coral
    if (density > 300) return "#FFA07A"; // Light salmon
    if (density > 150) return "#FFB6C1"; // Light pink
    return "#FFE4E1"; // Misty rose - lowest density
  };

  const [hoveredRegion, setHoveredRegion] = React.useState(null);
  const [selectedRegion, setSelectedRegion] = React.useState(null);

  const handleRegionClick = (regionKey) => {
    setSelectedRegion(selectedRegion === regionKey ? null : regionKey);
  };

  return (
    <div className="philippine-map-container">
      <div
        className="map-wrapper"
        style={{ position: "relative", width: "100%", height: height }}
      >
        <svg
          viewBox="0 0 1000 800"
          style={{ width: "100%", height: "100%", background: "transparent" }}
        >
          {/* Define patterns and gradients */}
          <defs>
            <pattern
              id="stripes"
              patternUnits="userSpaceOnUse"
              width="4"
              height="4"
            >
              <rect width="4" height="4" fill="#ffffff" opacity="0.1" />
              <path
                d="M 0,4 l 4,-4 M -1,1 l 2,-2 M 3,5 l 2,-2"
                stroke="#000000"
                strokeWidth="0.5"
                opacity="0.2"
              />
            </pattern>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Luzon - Main Island */}
          <g id="luzon">
            {/* Region I - Ilocos */}
            <path
              d="M 300,150 L 320,140 L 340,145 L 355,155 L 365,170 L 370,190 L 375,210 L 380,230 L 385,250 L 390,270 L 385,285 L 375,295 L 360,300 L 340,295 L 325,285 L 315,270 L 310,250 L 305,230 L 300,210 L 295,190 L 298,170 Z"
              fill={getColor("Region I")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region I")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region I")}
              style={{
                cursor: "pointer",
                filter: selectedRegion === "Region I" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region I" ? "3" : "1.5",
              }}
            />

            {/* CAR - Cordillera */}
            <path
              d="M 360,155 L 380,150 L 400,155 L 415,165 L 425,180 L 430,195 L 425,210 L 415,220 L 400,225 L 385,220 L 375,210 L 370,195 L 365,180 Z"
              fill={getColor("CAR")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("CAR")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("CAR")}
              style={{
                cursor: "pointer",
                filter: selectedRegion === "CAR" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "CAR" ? "3" : "1.5",
              }}
            />

            {/* Region II - Cagayan Valley */}
            <path
              d="M 420,140 L 450,135 L 480,140 L 500,150 L 515,165 L 520,180 L 515,195 L 500,205 L 480,210 L 450,205 L 430,195 L 425,180 L 420,165 Z"
              fill={getColor("Region II")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region II")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region II")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region II" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region II" ? "3" : "1.5",
              }}
            />

            {/* Region III - Central Luzon */}
            <path
              d="M 360,300 L 390,295 L 420,300 L 450,310 L 475,325 L 485,345 L 480,365 L 470,380 L 450,390 L 420,385 L 390,380 L 365,370 L 350,355 L 345,335 L 350,315 Z"
              fill={getColor("Region III")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region III")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region III")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region III" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region III" ? "3" : "1.5",
              }}
            />

            {/* NCR - National Capital Region */}
            <circle
              cx="425"
              cy="360"
              r="20"
              fill={getColor("NCR")}
              stroke="#e2e8f0"
              strokeWidth="2"
              onMouseEnter={() => setHoveredRegion("NCR")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("NCR")}
              style={{
                cursor: "pointer",
                filter: selectedRegion === "NCR" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "NCR" ? "4" : "2",
              }}
            />

            {/* Region IV-A - CALABARZON */}
            <path
              d="M 390,380 L 420,385 L 450,390 L 475,400 L 490,420 L 485,445 L 475,465 L 450,475 L 420,470 L 390,465 L 365,450 L 350,430 L 355,410 L 370,395 Z"
              fill={getColor("Region IV-A")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region IV-A")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region IV-A")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region IV-A" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region IV-A" ? "3" : "1.5",
              }}
            />

            {/* Region IV-B - MIMAROPA */}
            <path
              d="M 280,420 L 310,415 L 335,425 L 350,440 L 345,460 L 335,475 L 310,480 L 285,475 L 265,465 L 255,445 L 260,425 Z"
              fill={getColor("Region IV-B")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region IV-B")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region IV-B")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region IV-B" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region IV-B" ? "3" : "1.5",
              }}
            />

            {/* Region V - Bicol */}
            <path
              d="M 475,465 L 505,470 L 530,480 L 545,495 L 540,515 L 530,530 L 505,535 L 480,530 L 460,520 L 450,500 L 455,480 Z"
              fill={getColor("Region V")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region V")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region V")}
              style={{
                cursor: "pointer",
                filter: selectedRegion === "Region V" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region V" ? "3" : "1.5",
              }}
            />
          </g>

          {/* Visayas Islands */}
          <g id="visayas">
            {/* Region VI - Western Visayas */}
            <path
              d="M 320,540 L 350,535 L 375,545 L 390,560 L 385,580 L 375,595 L 350,600 L 325,595 L 305,585 L 295,565 L 300,545 Z"
              fill={getColor("Region VI")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region VI")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region VI")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region VI" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region VI" ? "3" : "1.5",
              }}
            />

            {/* Region VII - Central Visayas */}
            <path
              d="M 410,540 L 440,535 L 465,545 L 480,560 L 475,580 L 465,595 L 440,600 L 415,595 L 395,585 L 385,565 L 390,545 Z"
              fill={getColor("Region VII")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region VII")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region VII")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region VII" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region VII" ? "3" : "1.5",
              }}
            />

            {/* Region VIII - Eastern Visayas */}
            <path
              d="M 500,540 L 530,535 L 555,545 L 570,560 L 565,580 L 555,595 L 530,600 L 505,595 L 485,585 L 475,565 L 480,545 Z"
              fill={getColor("Region VIII")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region VIII")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region VIII")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region VIII" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region VIII" ? "3" : "1.5",
              }}
            />
          </g>

          {/* Mindanao - Southern Island */}
          <g id="mindanao">
            {/* Region IX - Zamboanga Peninsula */}
            <path
              d="M 280,620 L 310,615 L 335,625 L 350,640 L 345,660 L 335,675 L 310,680 L 285,675 L 265,665 L 255,645 L 260,625 Z"
              fill={getColor("Region IX")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region IX")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region IX")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region IX" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region IX" ? "3" : "1.5",
              }}
            />

            {/* Region X - Northern Mindanao */}
            <path
              d="M 370,620 L 400,615 L 425,625 L 440,640 L 435,660 L 425,675 L 400,680 L 375,675 L 355,665 L 345,645 L 350,625 Z"
              fill={getColor("Region X")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region X")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region X")}
              style={{
                cursor: "pointer",
                filter: selectedRegion === "Region X" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region X" ? "3" : "1.5",
              }}
            />

            {/* Region XI - Davao */}
            <path
              d="M 460,620 L 490,615 L 515,625 L 530,640 L 525,660 L 515,675 L 490,680 L 465,675 L 445,665 L 435,645 L 440,625 Z"
              fill={getColor("Region XI")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region XI")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region XI")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region XI" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region XI" ? "3" : "1.5",
              }}
            />

            {/* Region XII - SOCCSKSARGEN */}
            <path
              d="M 370,680 L 400,675 L 425,685 L 440,700 L 435,720 L 425,735 L 400,740 L 375,735 L 355,725 L 345,705 L 350,685 Z"
              fill={getColor("Region XII")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region XII")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region XII")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region XII" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region XII" ? "3" : "1.5",
              }}
            />

            {/* Region XIII - Caraga */}
            <path
              d="M 550,620 L 580,615 L 605,625 L 620,640 L 615,660 L 605,675 L 580,680 L 555,675 L 535,665 L 525,645 L 530,625 Z"
              fill={getColor("Region XIII")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("Region XIII")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("Region XIII")}
              style={{
                cursor: "pointer",
                filter:
                  selectedRegion === "Region XIII" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "Region XIII" ? "3" : "1.5",
              }}
            />

            {/* BARMM - Bangsamoro */}
            <path
              d="M 280,680 L 310,675 L 335,685 L 350,700 L 345,720 L 335,735 L 310,740 L 285,735 L 265,725 L 255,705 L 260,685 Z"
              fill={getColor("BARMM")}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              onMouseEnter={() => setHoveredRegion("BARMM")}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionClick("BARMM")}
              style={{
                cursor: "pointer",
                filter: selectedRegion === "BARMM" ? "url(#shadow)" : "none",
                strokeWidth: selectedRegion === "BARMM" ? "3" : "1.5",
              }}
            />
          </g>

          {/* Region Labels */}
          <text
            x="330"
            y="220"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            I
          </text>
          <text
            x="400"
            y="185"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            CAR
          </text>
          <text
            x="470"
            y="175"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            II
          </text>
          <text
            x="425"
            y="340"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            III
          </text>
          <text
            x="425"
            y="365"
            textAnchor="middle"
            fill="#111827"
            fontSize="14"
            fontWeight="bold"
          >
            NCR
          </text>
          <text
            x="425"
            y="430"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            IV-A
          </text>
          <text
            x="300"
            y="450"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            IV-B
          </text>
          <text
            x="500"
            y="500"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            V
          </text>
          <text
            x="345"
            y="570"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            VI
          </text>
          <text
            x="435"
            y="570"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            VII
          </text>
          <text
            x="525"
            y="570"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            VIII
          </text>
          <text
            x="315"
            y="650"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            IX
          </text>
          <text
            x="405"
            y="650"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            X
          </text>
          <text
            x="495"
            y="650"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            XI
          </text>
          <text
            x="405"
            y="710"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            XII
          </text>
          <text
            x="585"
            y="650"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            XIII
          </text>
          <text
            x="315"
            y="710"
            textAnchor="middle"
            fill="#f9fafb"
            fontSize="12"
            fontWeight="bold"
          >
            BARMM
          </text>
        </svg>

        {/* Enhanced Tooltip */}
        {hoveredRegion && (
          <div
            className="map-tooltip"
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "rgba(44, 62, 80, 0.95)",
              color: "white",
              padding: "15px",
              borderRadius: "8px",
              fontSize: "14px",
              zIndex: 1000,
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              minWidth: "200px",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "8px",
              }}
            >
              {hoveredRegion}
            </div>
            <div>
              Emigrants: {regionData[hoveredRegion].emigrants.toLocaleString()}
            </div>
            <div>
              Population:{" "}
              {regionData[hoveredRegion].population.toLocaleString()}
            </div>
            <div>
              Density: {getEmigrantDensity(hoveredRegion).toFixed(1)} per 100k
            </div>
          </div>
        )}

        {/* Selected Region Info Panel */}
        {selectedRegion && (
          <div
            className="region-info-panel"
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              background: "rgba(31, 41, 59, 0.95)",
              color: "#f9fafb",
              padding: "20px",
              borderRadius: "10px",
              fontSize: "14px",
              zIndex: 1000,
              boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
              minWidth: "250px",
              border: "2px solid " + getColor(selectedRegion),
            }}
          >
            <div
              style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "12px",
                color: getColor(selectedRegion),
              }}
            >
              📍 {selectedRegion}
            </div>
            <div style={{ marginBottom: "8px" }}>
              <strong>Total Emigrants:</strong>{" "}
              {regionData[selectedRegion].emigrants.toLocaleString()}
            </div>
            <div style={{ marginBottom: "8px" }}>
              <strong>Population:</strong>{" "}
              {regionData[selectedRegion].population.toLocaleString()}
            </div>
            <div style={{ marginBottom: "8px" }}>
              <strong>Emigrant Density:</strong>{" "}
              {getEmigrantDensity(selectedRegion).toFixed(1)} per 100,000
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                marginTop: "10px",
              }}
            >
              Click region again to close
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Legend */}
      <div
        className="choropleth-legend"
        style={{
          marginTop: "20px",
          background: "var(--bg-secondary)",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
        }}
      >
        <h4
          style={{
            color: "var(--text-primary)",
            marginBottom: "15px",
            fontSize: "16px",
          }}
        >
          🗺️ Emigrant Density by Region (per 100,000 population)
        </h4>
        <div
          className="legend-scale"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
          }}
        >
          {[
            { color: "#8B0000", range: "> 2,500", label: "Very High" },
            { color: "#B22222", range: "2,000 - 2,500", label: "High" },
            {
              color: "#DC143C",
              range: "1,500 - 2,000",
              label: "Above Average",
            },
            { color: "#FF4500", range: "1,000 - 1,500", label: "Average" },
            { color: "#FF6347", range: "700 - 1,000", label: "Below Average" },
            { color: "#FF7F50", range: "500 - 700", label: "Low" },
            { color: "#FFA07A", range: "300 - 500", label: "Very Low" },
            { color: "#FFB6C1", range: "150 - 300", label: "Minimal" },
            { color: "#FFE4E1", range: "< 150", label: "Lowest" },
          ].map((item, index) => (
            <div
              key={index}
              className="legend-item"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                minWidth: "140px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "15px",
                  backgroundColor: item.color,
                  border: "1px solid var(--border-color)",
                  borderRadius: "3px",
                }}
              ></div>
              <div style={{ fontSize: "12px" }}>
                <div
                  style={{ fontWeight: "bold", color: "var(--text-primary)" }}
                >
                  {item.label}
                </div>
                <div style={{ color: "var(--text-secondary)" }}>
                  {item.range}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: "15px",
            fontSize: "12px",
            color: "var(--text-secondary)",
            fontStyle: "italic",
          }}
        >
          💡 Click on any region for detailed information. Hover for quick
          stats.
        </div>
      </div>
    </div>
  );
};

export default PhilippineMap;
