import React from "react";

// Each column has the same line length, but dots are distributed for visual balance
const maxDots = 7;
const dotColors = [
  ["#F6E7C1", "#BFD7EA", "#F7D6D6", "#D1D5DB", "#BFD7EA", "#D1D5DB", "#F7D6D6"], // full dots
  [null, "#F6E7C1", "#BFD7EA", "#F7D6D6", "#D1D5DB", "#BFD7EA", "#F7D6D6"], // missing top dot
  [null, null, "#BFD7EA", "#F7D6D6", "#D1D5DB", "#BFD7EA", "#F7D6D6"], // missing top 2 dots
  [null, "#F6E7C1", "#BFD7EA", "#F7D6D6", "#D1D5DB", "#BFD7EA", "#F7D6D6"], // missing top dot
  [null, null, null, "#F6E7C1", "#BFD7EA", "#F7D6D6", "#D1D5DB"], // only bottom 4 dots
  [null, null, null, null, "#F6E7C1", "#BFD7EA", "#F7D6D6"], // only bottom 3 dots
];

const dotRadius = 3.5;
const dotGap = 1.5;
const barHeight = dotRadius * 2 * maxDots + dotGap * (maxDots - 1);
const barWidth = 12;
const barGap = 5;
const svgHeight = barHeight + 6;
const svgWidth = barWidth * dotColors.length + barGap * (dotColors.length - 1);

export default function MindfulnessDotBar() {
  return (
    <svg width={svgWidth} height={svgHeight}>
      {dotColors.map((dayColors, dayIdx) => {
        const x = dayIdx * (barWidth + barGap) + barWidth / 2;
        const startY = (svgHeight - barHeight) / 2 + 2;
        return (
          <g key={dayIdx}>
            <line
              x1={x}
              y1={startY - 10}
              x2={x}
              y2={startY + barHeight}
              stroke="#D1D5DB"
              strokeWidth={1}
            />
            {dayColors.map((color, dotIdx) => {
              const y = startY + dotIdx * (dotRadius * 2 + dotGap);
              if (!color) return null;
              return (
                <circle
                  key={dotIdx}
                  cx={x}
                  cy={y}
                  r={dotRadius}
                  fill={color}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
