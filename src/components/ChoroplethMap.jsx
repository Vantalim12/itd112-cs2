import React from "react";
import PhilippineMap from "./PhilippineMap";

function ChoroplethMap({ data, height = 500 }) {
  // This component now uses the Philippine map to show emigrant origins by region
  // The data parameter is not directly used since we're showing regional origin data
  // In a real implementation, you would map the country destination data to origin regions

  return (
    <div className="choropleth-container">
      <div style={{ marginBottom: "15px" }}>
        <p style={{ color: "#a0a0a0", fontSize: "14px", margin: 0 }}>
          Geographic distribution of Filipino emigrants by region of origin.
          Darker regions indicate higher emigration rates.
        </p>
      </div>
      <PhilippineMap data={data} height={height} />
    </div>
  );
}

export default ChoroplethMap;
