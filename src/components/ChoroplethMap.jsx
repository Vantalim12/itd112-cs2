import React from "react";
import PhilippinesChoropleth from "./PhilippinesChoropleth";

function ChoroplethMap({ data, height = 700 }) {
  // This component uses the Chart.js Geo library for professional choropleth visualization
  // The data parameter is not directly used since we're showing regional origin data
  // In a real implementation, you would map the country destination data to origin regions

  return (
    <div className="choropleth-container">
      <div style={{ marginBottom: "15px" }}>
        <p style={{ color: "#a0a0a0", fontSize: "14px", margin: 0 }}>
          Geographic distribution of Filipino emigrants by region of origin
          using Chart.js Geo library. Professional choropleth mapping with
          accurate geographic boundaries.
        </p>
      </div>
      <PhilippinesChoropleth data={data} height={height} />
    </div>
  );
}

export default ChoroplethMap;
