import React, { useState } from "react";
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

function CandlestickChart({ data, height = 450 }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Prepare candlestick data using female as "close" and male as "open"
  // This creates the classic candlestick pattern visualization
  const candlestickData = (data || []).map((item) => {
    const open = typeof item.male === "number" ? item.male : 0;
    const close = typeof item.female === "number" ? item.female : 0;
    const high = Math.max(open, close);
    const low = Math.min(open, close);
    const bullish = close >= open; // green when close >= open

    return {
      year: item.year,
      open,
      close,
      high,
      low,
      total: item.total,
      // Body bars (stacked): an invisible base (min of open/close) + visible body (abs diff)
      bodyBase: low,
      body: Math.abs(close - open),
      // Wick bars (stacked): an invisible base (low) + visible wick (high-low) with tiny width
      wickBase: low,
      wick: high - low,
      bullish,
    };
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="label">{`Year: ${data.year}`}</p>
          <p
            style={{ color: data.bullish ? "#22c55e" : "#ef4444" }}
          >{`Female (close): ${data.close.toLocaleString()}`}</p>
          <p
            style={{ color: data.bullish ? "#22c55e" : "#ef4444" }}
          >{`Male (open): ${data.open.toLocaleString()}`}</p>
          <p>{`Range high: ${data.high.toLocaleString()}`}</p>
          <p>{`Range low: ${data.low.toLocaleString()}`}</p>
          <p
            style={{ color: "#00C49F" }}
          >{`Total: ${data.total.toLocaleString()}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart
        data={candlestickData}
        margin={{ top: 20, right: 30, left: 20, bottom: 25 }}
        barCategoryGap="2%"
        barGap={-8}
        onClick={() => setSelectedIndex(null)}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis
          dataKey="year"
          tick={{ fill: "#cbd5e1", fontSize: 11 }}
          interval="preserveStartEnd"
          tickFormatter={(value) => {
            // Show every 5th year for better readability
            return value % 5 === 0 ||
              value === candlestickData[0]?.year ||
              value === candlestickData[candlestickData.length - 1]?.year
              ? value
              : "";
          }}
        />
        <YAxis
          tick={{ fill: "#cbd5e1" }}
          domain={["dataMin - 5000", "dataMax + 5000"]}
          label={{
            value: "Number of Emigrants",
            angle: -90,
            position: "insideLeft",
            fill: "#cbd5e1",
          }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          formatter={(value) => {
            if (value === "Candlestick") return "Candlestick (Female vs Male)";
            if (value === "High/Low") return "Wick (Range)";
            if (value === "total") return "Total";
            return value;
          }}
        />

        {/* Wicks (thin vertical lines) */}
        <Bar
          dataKey="wickBase"
          stackId="wick"
          fill="transparent"
          barSize={1.5}
          isAnimationActive={false}
        />
        <Bar
          dataKey="wick"
          stackId="wick"
          barSize={1.5}
          name="Wick (Range)"
          isAnimationActive={false}
        >
          {candlestickData.map((d, i) => (
            <Cell
              key={`wick-${i}`}
              fill={
                i === selectedIndex
                  ? "#fef08a"
                  : i === hoveredIndex
                  ? "#e2e8f0"
                  : "#94a3b8"
              }
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(i);
              }}
            />
          ))}
        </Bar>

        {/* Bodies (thicker rectangles) */}
        <Bar
          dataKey="bodyBase"
          stackId="body"
          fill="transparent"
          barSize={12}
          isAnimationActive={false}
        />
        <Bar
          dataKey="body"
          stackId="body"
          barSize={12}
          name="Body (Male vs Female)"
          cursor="pointer"
        >
          {candlestickData.map((d, i) => (
            <Cell
              key={`body-${i}`}
              fill={d.bullish ? "#22c55e" : "#ef4444"}
              stroke={
                i === selectedIndex
                  ? "#fef08a"
                  : i === hoveredIndex
                  ? "#e5e7eb"
                  : "transparent"
              }
              strokeWidth={i === selectedIndex ? 2 : 1}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(i);
              }}
            />
          ))}
        </Bar>

        {/* Optional total line on top */}
        {candlestickData.some((d) => typeof d.total === "number") && (
          <Line
            type="monotone"
            dataKey="total"
            stroke="#00C49F"
            strokeWidth={2}
            name="Total"
            dot={false}
          />
        )}
      </ComposedChart>
    </ResponsiveContainer>
  );
}
export default CandlestickChart;
