import React from "react";

const days = ["M", "T", "W", "T", "F", "S", "S"];
const data = [20, 40, 80, 70, 30, 30, 30];

interface HealthLineChartProps {
  onPointClick?: (index: number, value: number) => void;
}

export default function HealthLineChart({ onPointClick }: HealthLineChartProps) {
  // Calculate coordinates for SVG polyline
  const width = 340;
  const height = 180;
  const padding = 30; // Increased left padding for Y-axis numbers
  const step = (width - 2 * padding) / (data.length - 1);
  const maxY = 100;
  const points = data.map((y, i) => {
    const x = padding + i * step;
    const yCoord = height - padding - (y / maxY) * (height - 2 * padding);
    return `${x},${yCoord}`;
  });

  return (
  <div style={{ position: "relative", width: width, height: height + 60, paddingTop: 32 }}>
      <svg width={width} height={height}>
        {/* Y-axis number labels only */}
        {[0, 20, 40, 60, 80, 100].map((y) => (
          <text
            key={y}
            x={padding - 10}
            y={height - padding - (y / 100) * (height - 2 * padding) + 4}
            fontSize={13}
            fill="#6B7280"
            textAnchor="end"
            fontFamily="inherit"
          >{y}</text>
        ))}
        {/* Horizontal grid lines */}
        {[0, 20, 40, 60, 80, 100].map((y) => (
          <line
            key={y}
            x1={padding}
            y1={height - padding - (y / 100) * (height - 2 * padding)}
            x2={width - padding}
            y2={height - padding - (y / 100) * (height - 2 * padding)}
            stroke="#E5E7EB"
            strokeWidth={1}
          />
        ))}
        <polyline
          points={points.join(" ")}
          fill="none"
          stroke="#30286D"
          strokeWidth={2}
        />
        {/* Data points for click interaction */}
        {data.map((y, i) => {
          const x = padding + i * step;
          const yCoord = height - padding - (y / maxY) * (height - 2 * padding);
          return (
            <circle
              key={i}
              cx={x}
              cy={yCoord}
              r={6}
              fill="transparent"
              stroke="transparent"
              style={{ cursor: "pointer" }}
              onClick={() => onPointClick && onPointClick(i, y)}
            />
          );
        })}
      </svg>
      {/* Days labels */}
      <div style={{ display: "flex", justifyContent: "space-between", position: "absolute", left: padding, right: padding, bottom: 20, width: width - 2 * padding }}>
        {days.map((d) => (
          <span key={d} style={{ fontSize: 12, color: "#6B7280", minWidth: 20, textAlign: "center" }}>{d}</span>
        ))}
      </div>
    </div>
  );
}
