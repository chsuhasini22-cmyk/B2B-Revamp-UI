import React from "react";

interface MiniSparklineProps {
  data: number[];
  color?: string;
}

const width = 220;
const height = 104;
const padding = 8;

export default function MiniSparkline({ data, color = "#30286D" }: MiniSparklineProps) {
  const maxY = Math.max(...data, 100);
  const minY = Math.min(...data, 0);
  const step = (width - 2 * padding) / (data.length - 1);
  const pointsArr = data.map((y, i) => {
    const x = padding + i * step;
    const yCoord = height - padding - ((y - minY) / (maxY - minY || 1)) * (height - 2 * padding);
    return [x, yCoord];
  });
  const points = pointsArr.map(([x, y]) => `${x},${y}`).join(" ");
  // Area polygon points: line, then bottom right, bottom left, back to first
  const areaPoints = `${points} ${pointsArr[pointsArr.length - 1][0]},${height - padding} ${pointsArr[0][0]},${height - padding}`;

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      {/* Faded area above line */}
      <defs>
        <linearGradient id="sparklineGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#30286D" stopOpacity="0.18" />
          <stop offset="80%" stopColor="#30286D" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#30286D" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <polygon
        points={areaPoints}
        fill="url(#sparklineGradient)"
      />
        {/* X-axis line at the bottom */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#A0A0A0"
          strokeWidth={1.5}
        />
      {/* Line on top */}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={2}
      />
    </svg>
  );
}
