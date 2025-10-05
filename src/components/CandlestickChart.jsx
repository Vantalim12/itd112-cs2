import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

/**
 * Candlestick Chart Component
 * Shows high-low ranges with male-female data
 * Similar to financial candlestick but adapted for demographic data
 */
function CandlestickChart({ data, height = 350 }) {
  // Prepare data for candlestick visualization
  const candlestickData = data.map((item) => ({
    year: item.year,
    male: item.male,
    female: item.female,
    total: item.total,
    range: item.female - item.male, // Range between female and male
    high: Math.max(item.male, item.female),
    low: Math.min(item.male, item.female),
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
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
            Year: {data.year}
          </p>
          <p style={{ color: "#0088FE" }}>Male: {data.male.toLocaleString()}</p>
          <p style={{ color: "#FF8042" }}>
            Female: {data.female.toLocaleString()}
          </p>
          <p style={{ color: "#00C49F" }}>
            Total: {data.total.toLocaleString()}
          </p>
          <p style={{ fontSize: "0.85rem", color: "#666" }}>
            Difference: {Math.abs(data.range).toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart
        data={candlestickData}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="year" />
        <YAxis
          label={{
            value: "Number of Emigrants",
            angle: -90,
            position: "insideLeft",
          }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend />

        {/* Bar for Female (higher typically) */}
        <Bar dataKey="female" fill="#FF8042" name="Female" barSize={20}>
          {candlestickData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.female > entry.male ? "#FF8042" : "#0088FE"}
            />
          ))}
        </Bar>

        {/* Bar for Male */}
        <Bar dataKey="male" fill="#0088FE" name="Male" barSize={20} />

        {/* Line for Total */}
        <Line
          type="monotone"
          dataKey="total"
          stroke="#00C49F"
          strokeWidth={2}
          name="Total"
          dot={{ r: 4 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export default CandlestickChart;
