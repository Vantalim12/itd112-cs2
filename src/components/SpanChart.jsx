import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function SpanChart({ data, height = 350 }) {
  const spanData = data.map((item) => {
    const values = [];
    if (item.ageGroups) {
      // Logic for age data if needed in the future
      values.push(...Object.values(item.ageGroups));
    } else {
      // Default logic for civil status data
      if (item.single) values.push(item.single);
      if (item.married) values.push(item.married);
      if (item.widower) values.push(item.widower);
      if (item.separated) values.push(item.separated);
      if (item.divorced) values.push(item.divorced);
    }

    const max = Math.max(...values);
    const min = Math.min(...values);
    const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
    return { year: item.year, max, min, avg, range: max - min };
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="label">{`Year: ${data.year}`}</p>
          <p
            style={{ color: "#8884d8" }}
          >{`Max: ${data.max.toLocaleString()}`}</p>
          <p style={{ color: "#82ca9d" }}>{`Avg: ${Math.round(
            data.avg
          ).toLocaleString()}`}</p>
          <p
            style={{ color: "#ffc658" }}
          >{`Min: ${data.min.toLocaleString()}`}</p>
          <p>{`Range: ${data.range.toLocaleString()}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart
        data={spanData}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <defs>
          <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ffc658" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#ffc658" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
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
        <Area
          type="monotone"
          dataKey="max"
          stroke="#8884d8"
          fill="url(#colorMax)"
          name="Maximum"
          fillOpacity={0.6}
        />
        <Area
          type="monotone"
          dataKey="avg"
          stroke="#82ca9d"
          fill="#82ca9d"
          name="Average"
          fillOpacity={0.3}
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="min"
          stroke="#ffc658"
          fill="url(#colorMin)"
          name="Minimum"
          fillOpacity={0.6}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
export default SpanChart;
