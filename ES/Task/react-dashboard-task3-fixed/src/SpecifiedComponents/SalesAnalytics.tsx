import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { SalesAnalyticsPoint } from "../types";
import mockData from "../data/mockData.json";

// Chart dimensions
const H = 220;
const PX = 40;
const PY = 20;

const SalesAnalytics: React.FC = () => {
  const [points, setPoints] = useState<SalesAnalyticsPoint[]>([]);

  useEffect(() => {
    setPoints(mockData.salesAnalytics);
  }, []);

  if (!points.length) return <Typography>Loading...</Typography>;

  const W = 300; // used for math only — actual SVG is responsive

  const x = (i: number) => PX + (i / (points.length - 1)) * (W - PX * 2);
  const y = (v: number) => PY + (1 - v / 110) * (H - PY * 2);

  // Generate smooth curve
  const createSmoothPath = (pts: any[], key: "sales" | "profit") => {
    let d = `M ${x(0)} ${y(pts[0][key])}`;

    for (let i = 1; i < pts.length; i++) {
      const prevX = x(i - 1);
      const prevY = y(pts[i - 1][key]);
      const currX = x(i);
      const currY = y(pts[i][key]);
      const midX = (prevX + currX) / 2;
      const midY = (prevY + currY) / 2;
      d += ` Q ${prevX} ${prevY}, ${midX} ${midY}`;
    }

    d += ` T ${x(pts.length - 1)} ${y(pts[pts.length - 1][key])}`;
    return d;
  };

  const salesPath = createSmoothPath(points, "sales");
  const profitPath = createSmoothPath(points, "profit");

  return (
    <Card
      sx={{
        p: 2,
        borderRadius: "20px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        height: '95%',
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent sx={{ p: 1 }}>
        <Typography fontSize={17} fontWeight={600} mb={1}>
          Sales Analytics
        </Typography>

        {/* CHART */}
        <Box sx={{ width: "100%", overflow: "visible" }}>
          <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>

            {/* GRIDLINES */}
            {[0, 25, 50, 75, 100].map((t) => (
              <line
                key={t}
                x1={PX}
                x2={W - PX}
                y1={y(t)}
                y2={y(t)}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
            ))}

            {/* SALES LINE */}
            <path d={salesPath} stroke="#3b82f6" fill="none" strokeWidth="3" />

            {/* PROFIT LINE */}
            <path d={profitPath} stroke="#10b981" fill="none" strokeWidth="3" />

            {/* DOTS */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={x(i)} cy={y(p.sales)} r={4} fill="#3b82f6" />
                <circle cx={x(i)} cy={y(p.profit)} r={4} fill="#10b981" />
              </g>
            ))}
          </svg>
        </Box>

        {/* YEAR LABELS */}
        <Box
          mt={1}
          display="grid"
          gridTemplateColumns={`repeat(${points.length}, 1fr)`}
          textAlign="center"
        >
          {points.map((p) => (
            <Typography key={p.year} fontSize={12} color="#6b7280">
              {p.year}
            </Typography>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SalesAnalytics;
