import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";
import type { SalePoint } from "../types";

interface Props {
  data: SalePoint[];
}

const SalesChart = ({ data }: Props) => {
  // Convert raw data → normalized points
  const points = data.map((p, i) => ({
    id: p.id,
    label: p.label,
    value: p.value,
  }));

  const [hover, setHover] = useState<number | null>(null);

  const maxValue = 100;
  const minValue = 0;

  const W = 1000;
  const H = 330;
  const PX = 70;
  const PY = 40;

  const usableW = W - PX * 2;
  const usableH = H - PY * 2;

  const x = (i: number) => PX + (i / Math.max(points.length - 1, 1)) * usableW;

  const y = (v: number) =>
    PY + (1 - (v - minValue) / (maxValue - minValue)) * usableH;

  // ⭐ Smooth curve path (Bezier)
  const smoothPath = () => {
    let d = `M ${x(0)} ${y(points[0].value)}`;
    for (let i = 1; i < points.length; i++) {
      const cpX = (x(i - 1) + x(i)) / 2;
      d += ` C ${cpX} ${y(points[i - 1].value)}, ${cpX} ${y(
        points[i].value
      )}, ${x(i)} ${y(points[i].value)}`;
    }
    return d;
  };

  // const linePath = smoothPath();

  const linePath = points
    .map((p, i) =>
      i === 0 ? `M ${x(i)} ${y(p.value)}` : `L ${x(i)} ${y(p.value)}`
    )
    .join(" ");

  return (
    <Card
      sx={{
        borderRadius: "20px",
        p: 3,
        background: "#fff",
        boxShadow: "0 4px 25px rgba(0,0,0,0.05)",
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        {/* HEADER */}
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h6" fontWeight={600} sx={{ color: "#1e293b" }}>
            Sales Details
          </Typography>

          <Select
            size="small"
            defaultValue="october"
            sx={{
              borderRadius: "12px",
              height: 36,
              bgcolor: "#f8fafc",
              "& fieldset": { borderColor: "#e2e8f0" },
            }}
          >
            <MenuItem value="october">October</MenuItem>
          </Select>
        </Box>

        {/* CHART */}
        <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
          {/* GRID LINES */}
          {[20, 40, 60, 80, 100].map((tick) => (
            <g key={tick}>
              <line
                x1={PX}
                x2={W - PX}
                y1={y(tick)}
                y2={y(tick)}
                stroke="#eef2f7"
                strokeWidth={1}
              />
              <text x={PX - 35} y={y(tick) + 5} fill="#94a3b8" fontSize="12">
                {tick}%
              </text>
            </g>
          ))}

          {/* GRADIENT */}
          <defs>
            <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4285f4" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#4285f4" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* AREA FILL */}
          <path
            d={`${linePath}
              L ${x(points.length - 1)} ${H - PY}
              L ${x(0)} ${H - PY}
              Z`}
            fill="url(#salesFill)"
          />

          {/* SMOOTH LINE */}
          <path
            d={linePath}
            stroke="#4285f4"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* DOTS + TOOLTIP */}
          {points.map((p, i) => (
            <g key={p.id}>
              <circle
                cx={x(i)}
                cy={y(p.value)}
                r={hover === i ? 6 : 4}
                fill="#4285f4"
                style={{ transition: "0.15s", cursor: "pointer" }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />

              {hover === i && (
                <>
                  {/* Tooltip box */}
                  <rect
                    x={x(i) - 45}
                    y={y(p.value) - 55}
                    width="90"
                    height="28"
                    rx="6"
                    fill="#4285f4"
                  />

                  {/* Text */}
                  <text
                    x={x(i)}
                    y={y(p.value) - 37}
                    fill="#fff"
                    fontSize="12"
                    fontWeight={600}
                    textAnchor="middle"
                  >
                    {p.value}
                  </text>
                </>
              )}
            </g>
          ))}
        </svg>

        {/* X–AXIS LABELS */}
        <Box
          mt={2}
          display="grid"
          gridTemplateColumns={`repeat(${points.length}, 1fr)`}
          textAlign="center"
        >
          {points.map((p) => (
            <Typography key={p.id} fontSize={12} color="#6b7280">
              {p.label}
            </Typography>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SalesChart;
