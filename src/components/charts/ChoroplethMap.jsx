import React, { useState, useEffect } from "react";
import { ResponsiveChoropleth } from "@nivo/geo";

const ChoroplethMap = ({ height = 500 }) => {
  const [mapData, setMapData] = useState([]);
  const [geoData, setGeoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMapData();
  }, []);

  const loadMapData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load GeoJSON data
      const geoResponse = await fetch("/data/Provinces.json");
      if (!geoResponse.ok) {
        throw new Error("Failed to load GeoJSON data");
      }
      const geoJsonData = await geoResponse.json();
      console.log("Loaded GeoJSON:", geoJsonData);
      setGeoData(geoJsonData);

      // Load choropleth values
      const dataResponse = await fetch("/data/choropleth-values.json");
      if (!dataResponse.ok) {
        throw new Error("Failed to load choropleth data");
      }
      const dataValues = await dataResponse.json();
      console.log("Loaded choropleth data:", dataValues);
      setMapData(dataValues);

      setLoading(false);
    } catch (err) {
      console.error("Error loading map data:", err);
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          height: `${height}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-secondary)",
          borderRadius: "8px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", marginBottom: "10px" }}>🗺️</div>
          <div>Loading Philippine Map...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          height: `${height}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-secondary)",
          borderRadius: "8px",
          color: "#ff6b6b",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", marginBottom: "10px" }}>❌</div>
          <div>Error loading map: {error}</div>
          <button
            onClick={loadMapData}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              background: "var(--primary)",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!geoData || !mapData.length) {
    return (
      <div
        style={{
          height: `${height}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-secondary)",
          borderRadius: "8px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", marginBottom: "10px" }}>🗺️</div>
          <div>No map data available</div>
        </div>
      </div>
    );
  }

  const maxValue = Math.max(...mapData.map((d) => d.value));

  console.log("Rendering map with:", {
    mapDataLength: mapData.length,
    geoDataFeatures: geoData?.features?.length,
    maxValue,
    mapData: mapData.slice(0, 3), // First 3 items for debugging
    geoDataSample: geoData?.features?.[0], // First feature for debugging
    allFeatureIds: geoData?.features?.map((f) => f.properties?.ADM1_PCODE),
  });

  return (
    <div
      className="choropleth-map-container"
      style={{
        height: `${height}px`,
        width: "100%",
        background: "#0b1220",
        borderRadius: "8px",
      }}
    >
      <ResponsiveChoropleth
        data={mapData}
        features={geoData.features}
        featureId={(f) => f.properties.ADM1_PCODE}
        domain={[0, maxValue]}
        unknownColor="#334155"
        colors="YlOrRd"
        projectionType="naturalEarth1"
        projectionScale={1800}
        projectionTranslation={[0.98, 0.78]}
        projectionRotation={[0, 0, 0]}
        enableGraticule={true}
        graticuleLineColor="#2b3345"
        borderWidth={0.6}
        borderColor="#ffffff"
      />
    </div>
  );
};

export default ChoroplethMap;
