import React from "react";

const SimpleChoroplethTest = () => {
  const testData = [{ id: "test1", value: 100 }];

  const testFeatures = [
    {
      type: "Feature",
      id: "test1",
      properties: { name: "Test Region" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [0, 0],
            [10, 0],
            [10, 10],
            [0, 10],
            [0, 0],
          ],
        ],
      },
    },
  ];

  return (
    <div style={{ height: "400px", width: "100%", background: "#f0f0f0" }}>
      <h3>Simple Choropleth Test</h3>
      <p>Data: {JSON.stringify(testData)}</p>
      <p>Features: {testFeatures.length}</p>
      <div
        style={{
          width: "100px",
          height: "100px",
          background: "#ff0000",
          margin: "20px",
        }}
      >
        Test Rectangle
      </div>
    </div>
  );
};

export default SimpleChoroplethTest;
