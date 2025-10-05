import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

/**
 * Choropleth Map Component
 * Visualizes geographic distribution with color-coded bars representing countries
 * Note: A true choropleth would use an actual world map with colored regions,
 * but we're using a horizontal bar chart styled like a heatmap for clarity
 */
function ChoroplethMap({ data, height = 400 }) {
  // Sort data by total descending
  const sortedData = [...data].sort((a, b) => b.total - a.total).slice(0, 11); // Top 11 countries

  // Generate colors based on value (choropleth style)
  const getColor = (value, max) => {
    const intensity = value / max;
    if (intensity > 0.8) return "#0d47a1"; // Dark blue
    if (intensity > 0.6) return "#1976d2"; // Medium-dark blue
    if (intensity > 0.4) return "#42a5f5"; // Medium blue
    if (intensity > 0.2) return "#90caf9"; // Light blue
    return "#bbdefb"; // Very light blue
  };

  const maxValue = Math.max(...sortedData.map((d) => d.total));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const percentage = ((data.total / maxValue) * 100).toFixed(2);
      return (
        <div
          className="custom-tooltip"
          style={{
            background: "white",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          <p style={{ fontWeight: "bold", marginBottom: "5px" }}>
            {data.country}
          </p>
          <p style={{ color: "#0088FE" }}>
            Emigrants: {data.total.toLocaleString()}
          </p>
          <p style={{ fontSize: "0.85rem", color: "#666" }}>
            {percentage}% of maximum
          </p>
        </div>
      );
    }
    return null;
  };

  // Calculate percentage for each country
  const dataWithPercentage = sortedData.map((item) => ({
    ...item,
    percentage: ((item.total / maxValue) * 100).toFixed(1),
  }));

  return (
    <div className="choropleth-container">
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={dataWithPercentage}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis
            type="number"
            label={{
              value: "Total Emigrants",
              position: "insideBottom",
              offset: -10,
            }}
          />
          <YAxis type="category" dataKey="country" width={90} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="total" name="Total Emigrants" radius={[0, 8, 8, 0]}>
            {dataWithPercentage.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getColor(entry.total, maxValue)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Color Legend */}
      <div className="choropleth-legend">
        <h4>Intensity Scale</h4>
        <div className="legend-scale">
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ background: "#bbdefb" }}
            ></span>
            <span>Low (0-20%)</span>
          </div>
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ background: "#90caf9" }}
            ></span>
            <span>Medium-Low (20-40%)</span>
          </div>
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ background: "#42a5f5" }}
            ></span>
            <span>Medium (40-60%)</span>
          </div>
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ background: "#1976d2" }}
            ></span>
            <span>Medium-High (60-80%)</span>
          </div>
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ background: "#0d47a1" }}
            ></span>
            <span>High (80-100%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChoroplethMap;
